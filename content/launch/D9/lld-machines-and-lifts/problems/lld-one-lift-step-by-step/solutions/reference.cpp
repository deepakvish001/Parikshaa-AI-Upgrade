#include <bits/stdc++.h>
using namespace std;

class Lift;

struct Panel {
    virtual ~Panel() = default;
    virtual void opened(Lift& lift, int floor) = 0;
};

class Lift {
    int top, at;
    string way = "none";
    map<int, set<string>> open;
    vector<shared_ptr<Panel>> panels;

    bool add(int floor, const string& kind) {
        if (floor < 0 || floor > top) return false;
        open[floor].insert(kind);
        return true;
    }

    bool somethingAhead() const {
        if (way == "up") return open.rbegin()->first > at;
        return way == "down" && open.begin()->first < at;
    }

    void turnToNearest() {
        int nearest = open.begin()->first;
        for (const auto& [floor, kinds] : open)
            if (abs(floor - at) <= abs(nearest - at)) nearest = floor;
        way = nearest > at ? "up" : "down";
    }

public:
    Lift(int top, int start) : top(top), at(start) {}
    int floor() const { return at; }
    string direction() const { return way; }
    vector<int> waiting() const {
        vector<int> floors;
        for (const auto& [floor, kinds] : open) floors.push_back(floor);
        return floors;
    }
    void addPanel(shared_ptr<Panel> panel) { panels.push_back(move(panel)); }
    bool press(int floor) { return add(floor, "inside"); }
    bool call(int floor, const string& direction) {
        return floor != (direction == "up" ? top : 0) && add(floor, direction);
    }
    string step() {
        if (open.empty()) {
            way = "none";
            return "idle";
        }
        bool ahead = somethingAhead();
        auto here = open.find(at);
        if (here != open.end()) {
            size_t served = here->second.erase("inside");
            for (string kind : {"up", "down"})
                if (!ahead || kind == way) served += here->second.erase(kind);
            if (here->second.empty()) open.erase(here);
            if (served > 0) {
                for (const auto& panel : panels) panel->opened(*this, at);
                return "open";
            }
        }
        if (!ahead) turnToNearest();
        at += way == "up" ? 1 : -1;
        return way;
    }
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
