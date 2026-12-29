#include <bits/stdc++.h>
using namespace std;

class BatterEntry {
public:
    explicit BatterEntry(string name) {} // TODO
    string name() const { return ""; }
    void addBall(int runs) {}
    bool correctBall(int number, int runs) { return false; }
    int runs() const { return 0; }
    int balls() const { return 0; }
    int boundaries() const { return 0; }
    int strikeRate() const { return 0; }
    bool isFasterThan(const BatterEntry& other) const { return false; }
};

// ---- The program around your classes. ----
int main() {
    int q, a, b;
    cin >> q;
    map<string, unique_ptr<BatterEntry>> board;
    while (q--) {
        string command, who, other;
        cin >> command >> who;
        if (command == "batter") {
            board[who] = make_unique<BatterEntry>(who);
            continue;
        }
        BatterEntry& e = *board[who];
        if (command == "ball") { cin >> a; e.addBall(a); }
        else if (command == "fix") { cin >> a >> b; cout << (e.correctBall(a, b) ? "fixed" : "refused") << "\n"; }
        else if (command == "card")
            cout << e.name() << " " << e.runs() << " " << e.balls() << " " << e.boundaries() << " " << e.strikeRate() << "\n";
        else { cin >> other; cout << (e.isFasterThan(*board[other]) ? "yes" : "no") << "\n"; }
    }
}
