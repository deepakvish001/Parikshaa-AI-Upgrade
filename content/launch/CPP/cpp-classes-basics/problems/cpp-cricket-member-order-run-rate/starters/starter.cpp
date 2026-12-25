#include <iostream>
#include <vector>
using namespace std;

int note(const char* label, int value) {
    cout << label << ' ' << value << '\n';
    return value;
}

// Write the class Spell here.
class Spell {
public:
    Spell(int runs, int overs, int extra) {}
    int balls() const { return 0; }
    int economy() const { return 0; }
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
