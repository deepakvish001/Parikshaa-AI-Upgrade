#include <bits/stdc++.h>
using namespace std;

struct Sender {
    virtual ~Sender() = default;
    virtual bool send(const string& to, const string& text) = 0;
};

class OrderNotifier {
public:
    explicit OrderNotifier(shared_ptr<Sender> sender) {} // TODO
    bool follow(const string& order, const string& person) { return false; }
    int change(const string& order, const string& status) { return 0; }
    int retry() { return 0; }
    int waiting() const { return 0; }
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
