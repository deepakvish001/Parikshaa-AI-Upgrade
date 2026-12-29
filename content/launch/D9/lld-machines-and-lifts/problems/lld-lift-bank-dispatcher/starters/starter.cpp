#include <bits/stdc++.h>
using namespace std;

struct LiftView {
    int id, floor;
    vector<int> stops;
};

struct Dispatcher {
    virtual ~Dispatcher() = default;
    virtual int choose(int floor, vector<LiftView>& views) = 0;
};

class NearestLift : public Dispatcher {
public:
    int choose(int floor, vector<LiftView>& views) override { return 0; } // TODO
};

class LeastBusy : public Dispatcher {
public:
    int choose(int floor, vector<LiftView>& views) override { return 0; }
};

class LiftBank {
public:
    LiftBank(int count, int top, shared_ptr<Dispatcher> dispatcher) {}
    void setDispatcher(shared_ptr<Dispatcher> dispatcher) {}
    int call(int floor) { return 0; }
    vector<int> tick() { return {}; }
    vector<int> takeOut(int id) { return {}; }
    bool putBack(int id) { return false; }
    vector<LiftView> views() const { return {}; }
};

// ---- The program around your classes. ----
class Turns : public Dispatcher {
    int last = 0;

public:
    int choose(int, vector<LiftView>& views) override {
        int next = views[0].id;
        for (int i = (int)views.size() - 1; i >= 0; i--)
            if (views[i].id > last) next = views[i].id;
        return last = next;
    }
};

class Last : public Dispatcher {
public:
    int choose(int, vector<LiftView>& views) override {
        int id = views.back().id;
        views.clear();
        return id;
    }
};

class Fixed : public Dispatcher {
    int id;

public:
    explicit Fixed(int id) : id(id) {}
    int choose(int, vector<LiftView>&) override { return id; }
};

string text(const vector<int>& items, const string& between) {
    string line;
    for (int x : items) line += (line.empty() ? "" : between) + to_string(x);
    return line.empty() ? "-" : line;
}

shared_ptr<Dispatcher> readRule() {
    string kind;
    cin >> kind;
    if (kind == "nearest") return make_shared<NearestLift>();
    if (kind == "busy") return make_shared<LeastBusy>();
    if (kind == "turns") return make_shared<Turns>();
    if (kind == "last") return make_shared<Last>();
    int id;
    cin >> id;
    return make_shared<Fixed>(id);
}

int main() {
    cin.tie(nullptr);
    int q, a, b;
    cin >> q;
    LiftBank bank(1, 1, nullptr);
    while (q--) {
        string name;
        cin >> name;
        if (name == "bank") { cin >> a >> b; bank = LiftBank(a, b, make_shared<NearestLift>()); }
        else if (name == "rule") bank.setDispatcher(readRule());
        else if (name == "call") { cin >> a; cout << bank.call(a) << "\n"; }
        else if (name == "tick") {
            vector<int> done;
            for (cin >> a; a > 0; a--)
                for (int id : bank.tick()) done.push_back(id);
            cout << text(done, " ") << "\n";
        }
        else if (name == "out") { cin >> a; cout << text(bank.takeOut(a), " ") << "\n"; }
        else if (name == "back") { cin >> a; cout << (bank.putBack(a) ? "yes" : "no") << "\n"; }
        else {
            string line;
            for (const LiftView& v : bank.views())
                line += (line.empty() ? "" : " ") + to_string(v.id) + "@" + to_string(v.floor) + ":" + text(v.stops, ",");
            cout << (line.empty() ? "-" : line) << "\n";
        }
    }
}
