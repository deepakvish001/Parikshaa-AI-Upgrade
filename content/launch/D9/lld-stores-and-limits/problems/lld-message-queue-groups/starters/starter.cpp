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

class Broker {
public:
    Broker(int maxTries, shared_ptr<RetryRule> retryRule, shared_ptr<DeadBox> deadBox) {} // TODO
    bool subscribe(const string& topic, const string& group) { return false; }
    int publish(const string& topic, const string& text) { return 0; }
    optional<Message> poll(const string& topic, const string& group, long long now) { return nullopt; }
    bool ack(const string& topic, const string& group, int id) { return false; }
    bool fail(const string& topic, const string& group, int id, long long now) { return false; }
    int pending(const string& topic, const string& group) { return 0; }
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
