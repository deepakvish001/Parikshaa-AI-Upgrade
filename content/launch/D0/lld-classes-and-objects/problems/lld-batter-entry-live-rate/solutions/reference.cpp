#include <bits/stdc++.h>
using namespace std;

class BatterEntry {
    string who;
    vector<int> faced;

public:
    explicit BatterEntry(string name) : who(move(name)) {}
    string name() const { return who; }
    void addBall(int runs) { faced.push_back(runs); }
    bool correctBall(int number, int runs) {
        if (number < 1 || number > balls()) return false;
        faced[number - 1] = runs;
        return true;
    }
    int runs() const {
        int sum = 0;
        for (int r : faced) sum += r;
        return sum;
    }
    int balls() const { return (int)faced.size(); }
    int boundaries() const {
        int found = 0;
        for (int r : faced) found += r == 4 || r == 6;
        return found;
    }
    int strikeRate() const { return faced.empty() ? 0 : runs() * 100 / balls(); }
    bool isFasterThan(const BatterEntry& other) const { return strikeRate() > other.strikeRate(); }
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
