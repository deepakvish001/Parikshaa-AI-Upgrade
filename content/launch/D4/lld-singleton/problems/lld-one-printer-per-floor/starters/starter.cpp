#include <bits/stdc++.h>
using namespace std;

class Printer {
public:
    static shared_ptr<Printer> forFloor(int floor) { return make_shared<Printer>(); } // TODO
    static bool share(int floor, int other) { return false; }
    static vector<int> floors() { return {}; }
    static int made() { return 0; }
    int home() const { return 0; }
    void add(const string& paper) {}
    string printNext() { return ""; }
    int waiting() const { return 0; }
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
