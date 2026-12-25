#include <iostream>
#include <vector>
using namespace std;

int note(const char* label, int value) {
    cout << label << ' ' << value << '\n';
    return value;
}

class Spell {
    int balls_;
    int runs_;
    int economy_;

public:
    Spell(int runs, int overs, int extra)
        : balls_(note("balls", overs * 6 + extra)),
          runs_(note("runs", runs)),
          economy_(note("economy", balls_ == 0 ? 0 : runs_ * 6 / balls_ * 100)) {}
    int balls() const { return balls_; }
    int economy() const { return economy_; }
};

int main() {
    int n;
    cin >> n;
    vector<Spell> spells;
    for (int i = 0; i < n; i++) {
        int runs, overs, extra;
        cin >> runs >> overs >> extra;
        spells.push_back(Spell(runs, overs, extra));
    }
    int best = 0, rate = 0;
    for (int i = 0; i < n; i++) {
        const Spell& s = spells[i];
        if (s.balls() == 0) continue;
        if (best == 0 || s.economy() < rate) {
            best = i + 1;
            rate = s.economy();
        }
    }
    cout << best << ' ' << rate << '\n';
    return 0;
}
