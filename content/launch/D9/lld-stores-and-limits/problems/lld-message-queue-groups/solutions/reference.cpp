#include <bits/stdc++.h>
using namespace std;

struct Message {
    int id;
    string text;
};

struct RetryRule {
    virtual ~RetryRule() = default;
    virtual long long waitAfter(int tries) const = 0;
};

struct DeadBox {
    virtual ~DeadBox() = default;
    virtual void take(const string& topic, const string& group, const Message& message) = 0;
};

struct Entry {
    Message message;
    int tries = 0;
    long long readyAt = 0;
};

// What one group still has to do in one topic.
class Line {
    map<int, Entry> waiting, out;

public:
    void add(const Message& message) { waiting[message.id] = Entry{message}; }
    optional<Message> next(long long now) {
        for (auto& [id, entry] : waiting) {
            if (entry.readyAt > now) continue;
            Entry taken = entry;
            taken.tries++;
            waiting.erase(taken.message.id);
            out[taken.message.id] = taken;
            return taken.message;
        }
        return nullopt;
    }
    optional<Entry> takeBack(int id) {
        auto it = out.find(id);
        if (it == out.end()) return nullopt;
        Entry entry = it->second;
        out.erase(it);
        return entry;
    }
    void waitUntil(Entry entry, long long time) {
        entry.readyAt = time;
        waiting[entry.message.id] = entry;
    }
    int size() const { return waiting.size() + out.size(); }
};

class Broker {
    int maxTries, lastId = 0;
    shared_ptr<RetryRule> retryRule;
    shared_ptr<DeadBox> deadBox;
    map<string, map<string, Line>> topics;

    Line* line(const string& topic, const string& group) {
        auto t = topics.find(topic);
        if (t == topics.end()) return nullptr;
        auto g = t->second.find(group);
        return g == t->second.end() ? nullptr : &g->second;
    }

public:
    Broker(int maxTries, shared_ptr<RetryRule> retryRule, shared_ptr<DeadBox> deadBox)
        : maxTries(maxTries), retryRule(move(retryRule)), deadBox(move(deadBox)) {}
    bool subscribe(const string& topic, const string& group) {
        return topics[topic].emplace(group, Line()).second;
    }
    int publish(const string& topic, const string& text) {
        Message message{++lastId, text};
        auto t = topics.find(topic);
        if (t != topics.end())
            for (auto& [group, line] : t->second) line.add(message);
        return message.id;
    }
    optional<Message> poll(const string& topic, const string& group, long long now) {
        Line* l = line(topic, group);
        return l ? l->next(now) : nullopt;
    }
    bool ack(const string& topic, const string& group, int id) {
        Line* l = line(topic, group);
        return l && l->takeBack(id);
    }
    bool fail(const string& topic, const string& group, int id, long long now) {
        Line* l = line(topic, group);
        optional<Entry> entry = l ? l->takeBack(id) : nullopt;
        if (!entry) return false;
        if (entry->tries >= maxTries) deadBox->take(topic, group, entry->message);
        else l->waitUntil(*entry, now + retryRule->waitAfter(entry->tries));
        return true;
    }
    int pending(const string& topic, const string& group) {
        Line* l = line(topic, group);
        return l ? l->size() : 0;
    }
};

// ---- The program around your class. ----
struct SameWait : RetryRule {
    long long seconds;
    explicit SameWait(long long seconds) : seconds(seconds) {}
    long long waitAfter(int tries) const override { return seconds; }
};

struct DoubleWait : SameWait {
    using SameWait::SameWait;
    long long waitAfter(int tries) const override { return seconds << (tries - 1); }
};

struct PrintingBox : DeadBox {
    void take(const string& topic, const string& group, const Message& message) override {
        cout << "dead " << topic << " " << group << " " << message.id << " " << message.text << "\n";
    }
};

int main() {
    int q;
    cin >> q;
    unique_ptr<Broker> broker;
    while (q--) {
        string name, topic, group;
        long long a, b;
        cin >> name >> topic >> group;
        if (name == "new") {
            cin >> a;
            shared_ptr<RetryRule> rule;
            if (group == "same") rule = make_shared<SameWait>(a);
            else rule = make_shared<DoubleWait>(a);
            broker = make_unique<Broker>(stoi(topic), rule, make_shared<PrintingBox>());
        } else if (name == "pub") cout << broker->publish(topic, group) << "\n";
        else if (name == "sub") cout << (broker->subscribe(topic, group) ? "yes\n" : "no\n");
        else if (name == "ack") { cin >> a; cout << (broker->ack(topic, group, a) ? "yes\n" : "no\n"); }
        else if (name == "fail") { cin >> a >> b; cout << (broker->fail(topic, group, a, b) ? "yes\n" : "no\n"); }
        else if (name == "poll") {
            cin >> a;
            optional<Message> message = broker->poll(topic, group, a);
            if (message) cout << message->id << " " << message->text << "\n";
            else cout << "-\n";
        } else cout << broker->pending(topic, group) << "\n";
    }
}
