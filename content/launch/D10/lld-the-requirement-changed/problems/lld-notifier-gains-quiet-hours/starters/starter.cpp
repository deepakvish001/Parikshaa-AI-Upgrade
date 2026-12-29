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
public:
    QuietHours(int from, int to) {} // TODO: messages wait from minute from to minute to
    int releaseAt(int now) const override { return now; }
};

class DailyDigest : public Rule {
public:
    explicit DailyDigest(int at) {} // new: messages wait for minute at
    int releaseAt(int now) const override { return now; }
};

class Notifier {
public:
    Sender& sender;
    vector<string> users;            // in the order they came
    map<string, set<string>> topics; // user -> the topics followed

    explicit Notifier(Sender& sender) : sender(sender) {}

    bool follow(const string& user, const string& topic) {
        if (!topics.count(user)) users.push_back(user);
        return topics[user].insert(topic).second;
    }

    bool unfollow(const string& user, const string& topic) {
        if (!topics.count(user)) return false;
        return topics[user].erase(topic) > 0;
    }

    void publish(int now, const string& topic, const string& text, bool urgent) {
        for (const string& user : users) {
            if (topics[user].count(topic)) {
                sender.send(user, {text});
            }
        }
    }

    void addRule(const string& user, shared_ptr<Rule> rule) {} // new

    void tick(int now) {} // new

    int waiting(const string& user) const { return 0; } // new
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
