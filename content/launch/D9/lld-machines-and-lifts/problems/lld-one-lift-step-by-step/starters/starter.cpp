#include <bits/stdc++.h>
using namespace std;

class Lift;

struct Panel {
    virtual ~Panel() = default;
    virtual void opened(Lift& lift, int floor) = 0;
};

class Lift {
public:
    Lift(int top, int start) {} // TODO
    int floor() const { return 0; }
    string direction() const { return ""; }
    vector<int> waiting() const { return {}; }
    void addPanel(shared_ptr<Panel> panel) {}
    bool press(int floor) { return false; }
    bool call(int floor, const string& direction) { return false; }
    string step() { return ""; }
};

// ---- The program around your classes. ----
class Board : public Panel {
    string name;

public:
    explicit Board(string name) : name(move(name)) {}
    void opened(Lift&, int floor) override { cout << name << " " << floor << "\n"; }
};

class Robot : public Panel {
    int from, to;

public:
    Robot(int from, int to) : from(from), to(to) {}
    void opened(Lift& lift, int floor) override {
        if (floor == from) lift.press(to);
    }
};

int main() {
    cin.tie(nullptr);
    int q, a, b;
    cin >> q;
    vector<Lift> lifts;
    size_t now = 0;
    while (q--) {
        string name, word;
        cin >> name;
        if (name == "new") {
            cin >> a >> b;
            now = lifts.size();
            lifts.push_back(Lift(a, b));
            continue;
        }
        if (name == "use") {
            cin >> now;
            now--;
            continue;
        }
        Lift& lift = lifts[now];
        if (name == "press") { cin >> a; cout << (lift.press(a) ? "yes" : "no") << "\n"; }
        else if (name == "call") { cin >> a >> word; cout << (lift.call(a, word) ? "yes" : "no") << "\n"; }
        else if (name == "board") { cin >> word; lift.addPanel(make_shared<Board>(word)); }
        else if (name == "robot") { cin >> a >> b; lift.addPanel(make_shared<Robot>(a, b)); }
        else if (name == "step") { word = lift.step(); cout << word << " " << lift.floor() << "\n"; }
        else if (name == "waiting") {
            string line;
            for (int f : lift.waiting()) line += (line.empty() ? "" : " ") + to_string(f);
            cout << (line.empty() ? "-" : line) << "\n";
        } else {
            a = 0;
            if (name == "go") cin >> a;
            while (a-- > 0) lift.step();
            cout << lift.floor() << " " << lift.direction() << "\n";
        }
    }
}
