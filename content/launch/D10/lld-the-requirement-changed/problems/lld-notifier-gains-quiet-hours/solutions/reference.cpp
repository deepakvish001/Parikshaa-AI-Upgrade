#include <bits/stdc++.h>
using namespace std;

struct Sender {
    virtual ~Sender() = default;
    virtual void send(const string& user, const vector<string>& texts) = 0;
};

struct Rule {
    virtual ~Rule() = default;
    virtual int releaseAt(int now) const = 0;
};

class QuietHours : public Rule {
    int from, length;

public:
    QuietHours(int from, int to) : from(from), length((to - from + 1440) % 1440) {}
    int releaseAt(int now) const override {
        int into = (now % 1440 - from + 1440) % 1440;
        return into < length ? now + length - into : now;
    }
};

class DailyDigest : public Rule {
    int at;

public:
    explicit DailyDigest(int at) : at(at) {}
    int releaseAt(int now) const override { return now + (at - now % 1440 + 1440) % 1440; }
};

struct Person {
    string name;
    set<string> topics;
    vector<shared_ptr<Rule>> rules;
    vector<pair<int, string>> waiting; // release minute, text

    int release(int now) const {
        for (const auto& rule : rules) now = rule->releaseAt(now);
        return now;
    }
};

class Notifier {
    Sender& sender;
    vector<Person> people; // in the order they came

    const Person* find(const string& user) const {
        for (const Person& p : people)
            if (p.name == user) return &p;
        return nullptr;
    }

    Person& person(const string& user) {
        if (const Person* known = find(user)) return const_cast<Person&>(*known);
        people.push_back({user, {}, {}, {}});
        return people.back();
    }

public:
    explicit Notifier(Sender& sender) : sender(sender) {}

    bool follow(const string& user, const string& topic) { return person(user).topics.insert(topic).second; }

    bool unfollow(const string& user, const string& topic) {
        return find(user) && person(user).topics.erase(topic) > 0;
    }

    void addRule(const string& user, shared_ptr<Rule> rule) { person(user).rules.push_back(move(rule)); }

    void publish(int now, const string& topic, const string& text, bool urgent) {
        for (Person& p : people)
            if (p.topics.count(topic)) p.waiting.push_back({urgent ? now : p.release(now), text});
        tick(now);
    }

    void tick(int now) {
        for (Person& p : people) {
            vector<string> ready;
            vector<pair<int, string>> later;
            for (auto& w : p.waiting) {
                if (w.first <= now) ready.push_back(w.second);
                else later.push_back(w);
            }
            if (ready.empty()) continue;
            p.waiting = later;
            sender.send(p.name, ready);
        }
    }

    int waiting(const string& user) const {
        const Person* p = find(user);
        return p ? (int)p->waiting.size() : 0;
    }
};

// ---- The program around your classes. ----
class EverySlot : public Rule {
    int step;

public:
    explicit EverySlot(int step) : step(step) {}
    int releaseAt(int now) const override { return (now + step - 1) / step * step; }
};

struct Record : public Sender {
    string calls;
    void send(const string& user, const vector<string>& texts) override {
        if (!calls.empty()) calls += " ";
        calls += user + ":";
        for (size_t i = 0; i < texts.size(); i++) calls += (i ? "," : "") + texts[i];
    }
};

int main() {
    int q;
    cin >> q;
    Record record;
    Notifier notifier(record);
    while (q--) {
        string command, user, topic, text;
        int a, b;
        cin >> command;
        if (command == "follow" || command == "unfollow") {
            cin >> user >> topic;
            cout << ((command == "follow" ? notifier.follow(user, topic) : notifier.unfollow(user, topic)) ? "yes\n" : "no\n");
        } else if (command == "quiet") {
            cin >> user >> a >> b;
            notifier.addRule(user, make_shared<QuietHours>(a, b));
        } else if (command == "digest") {
            cin >> user >> a;
            notifier.addRule(user, make_shared<DailyDigest>(a));
        } else if (command == "every") {
            cin >> user >> a;
            notifier.addRule(user, make_shared<EverySlot>(a));
        } else if (command == "waiting") {
            cin >> user;
            cout << notifier.waiting(user) << "\n";
        } else {
            cin >> a;
            if (command == "tick") notifier.tick(a);
            else {
                cin >> topic >> text;
                notifier.publish(a, topic, text, command == "urgent");
            }
            cout << (record.calls.empty() ? "-" : record.calls) << "\n";
            record.calls.clear();
        }
    }
}
