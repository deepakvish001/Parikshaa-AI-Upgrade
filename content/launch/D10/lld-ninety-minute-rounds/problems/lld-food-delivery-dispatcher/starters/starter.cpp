#include <bits/stdc++.h>
using namespace std;

struct RiderRule {
    virtual ~RiderRule() = default;
    virtual int cost(int steps, int done) const = 0;
};

struct Log {
    virtual ~Log() = default;
    virtual void assigned(const string& order, const string& rider) = 0;
};

class Nearest : public RiderRule {
public:
    int cost(int steps, int done) const override { return 0; } // TODO
};

class FewestDone : public RiderRule {
public:
    int cost(int steps, int done) const override { return 0; }
};

class Dispatcher {
public:
    Dispatcher(shared_ptr<RiderRule> rule, shared_ptr<Log> log) {}
    bool addRider(const string& rider, int x, int y) { return false; }
    string order(const string& id, int fromX, int fromY, int toX, int toY) { return ""; }
    bool delivered(const string& id) { return false; }
    bool cancel(const string& id) { return false; }
    bool rest(const string& rider) { return false; }
    bool back(const string& rider) { return false; }
    void setRule(shared_ptr<RiderRule> rule) {}
    string status(const string& id) const { return ""; }
};

// ---- The program around your classes. ----
class Mixed : public RiderRule {
    int weight;

public:
    explicit Mixed(int weight) : weight(weight) {}
    int cost(int steps, int done) const override { return steps + weight * done; }
};

struct Diary : Log {
    string entries;
    void assigned(const string& order, const string& rider) override {
        entries += (entries.empty() ? "" : " ") + order + ">" + rider;
    }
};

string text(bool b) { return b ? "yes" : "no"; }

int main() {
    int q, x, y, u, v;
    cin >> q;
    auto diary = make_shared<Diary>();
    Dispatcher desk(make_shared<Nearest>(), diary);
    while (q--) {
        string name, a, said;
        cin >> name;
        if (name == "nearest") { desk.setRule(make_shared<Nearest>()); continue; }
        if (name == "fewest") { desk.setRule(make_shared<FewestDone>()); continue; }
        if (name == "mixed") { cin >> x; desk.setRule(make_shared<Mixed>(x)); continue; }
        if (name != "log") cin >> a;
        if (name == "log") { said = diary->entries.empty() ? "-" : diary->entries; diary->entries.clear(); }
        else if (name == "rider") { cin >> x >> y; said = text(desk.addRider(a, x, y)); }
        else if (name == "order") { cin >> x >> y >> u >> v; said = desk.order(a, x, y, u, v); }
        else if (name == "delivered") said = text(desk.delivered(a));
        else if (name == "cancel") said = text(desk.cancel(a));
        else if (name == "rest") said = text(desk.rest(a));
        else if (name == "back") said = text(desk.back(a));
        else said = desk.status(a);
        cout << said << "\n";
    }
}
