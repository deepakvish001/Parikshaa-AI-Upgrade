#include <bits/stdc++.h>
using namespace std;

class Printer {
    inline static map<int, shared_ptr<Printer>> byFloor;
    inline static int count = 0;

    int homeFloor;
    deque<string> papers;

    explicit Printer(int home) : homeFloor(home) { count++; }
    static bool isFloor(int floor) { return 1 <= floor && floor <= 30; }

public:
    static shared_ptr<Printer> forFloor(int floor) {
        if (!isFloor(floor)) return nullptr;
        auto& place = byFloor[floor];
        if (!place) place.reset(new Printer(floor));
        return place;
    }
    static bool share(int floor, int other) {
        if (!isFloor(floor) || !isFloor(other)) return false;
        if (floor == other || byFloor.count(floor)) return false;
        auto printer = forFloor(other);
        byFloor[floor] = printer;
        return true;
    }
    static vector<int> floors() {
        vector<int> all;
        for (const auto& entry : byFloor) all.push_back(entry.first);
        return all;
    }
    static int made() { return count; }

    int home() const { return homeFloor; }
    void add(const string& paper) { papers.push_back(paper); }
    string printNext() {
        if (papers.empty()) return "-";
        string first = papers.front();
        papers.pop_front();
        return first;
    }
    int waiting() const { return (int)papers.size(); }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    while (q--) {
        string name, paper;
        int a, b;
        cin >> name;
        if (name == "floors") {
            auto floors = Printer::floors();
            for (size_t i = 0; i < floors.size(); i++) cout << (i ? " " : "") << floors[i];
            cout << (floors.empty() ? "-\n" : "\n");
            continue;
        }
        if (name == "made") { cout << Printer::made() << "\n"; continue; }
        cin >> a;
        if (name == "share") { cin >> b; cout << (Printer::share(a, b) ? "yes" : "no") << "\n"; continue; }
        auto printer = Printer::forFloor(a);
        if (name == "add") cin >> paper;
        if (name == "same") {
            cin >> b;
            auto second = Printer::forFloor(b);
            cout << (!printer || !second ? "no-floor" : printer == second ? "yes" : "no") << "\n";
        }
        else if (!printer) cout << "no-floor\n";
        else if (name == "add") printer->add(paper);
        else if (name == "next") cout << printer->printNext() << "\n";
        else cout << (name == "waiting" ? printer->waiting() : printer->home()) << "\n";
    }
}
