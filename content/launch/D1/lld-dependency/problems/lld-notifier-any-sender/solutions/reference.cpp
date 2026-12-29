#include <bits/stdc++.h>
using namespace std;

struct Sender {
    virtual ~Sender() = default;
    virtual bool send(const string& to, const string& text) = 0;
};

class OrderNotifier {
    using Messages = vector<pair<string, string>>;
    shared_ptr<Sender> sender;
    map<string, vector<string>> followers;
    map<string, string> statuses;
    Messages failed;

    int deliver(const Messages& messages) {
        int delivered = 0;
        for (const auto& message : messages) {
            if (sender->send(message.first, message.second)) delivered++;
            else failed.push_back(message);
        }
        return delivered;
    }

public:
    explicit OrderNotifier(shared_ptr<Sender> sender) : sender(move(sender)) {}
    bool follow(const string& order, const string& person) {
        auto& people = followers[order];
        if (find(people.begin(), people.end(), person) != people.end()) return false;
        people.push_back(person);
        return true;
    }
    int change(const string& order, const string& status) {
        if (statuses[order] == status) return 0;
        statuses[order] = status;
        Messages messages;
        for (const auto& person : followers[order]) messages.push_back({person, order + " is " + status});
        return deliver(messages);
    }
    int retry() {
        Messages again;
        swap(again, failed);
        return deliver(again);
    }
    int waiting() const { return (int)failed.size(); }
};

// ---- The program around your classes. ----
struct FakeSender : public Sender {
    vector<string> calls;
    set<string> off;
    bool send(const string& to, const string& text) override {
        calls.push_back(to + ": " + text);
        return !off.count(to);
    }
};

int main() {
    int q;
    cin >> q;
    auto fake = make_shared<FakeSender>();
    OrderNotifier notifier(fake);
    while (q--) {
        string name, a, b;
        cin >> name;
        if (name == "off") { cin >> a; fake->off.insert(a); }
        else if (name == "on") { cin >> a; fake->off.erase(a); }
        else if (name == "follow") { cin >> a >> b; cout << (notifier.follow(a, b) ? "yes" : "no") << "\n"; }
        else if (name == "change") { cin >> a >> b; cout << notifier.change(a, b) << "\n"; }
        else if (name == "log") {
            if (fake->calls.empty()) cout << "-";
            for (size_t i = 0; i < fake->calls.size(); i++) cout << (i ? ", " : "") << fake->calls[i];
            cout << "\n";
            fake->calls.clear();
        } else cout << (name == "retry" ? notifier.retry() : notifier.waiting()) << "\n";
    }
}
