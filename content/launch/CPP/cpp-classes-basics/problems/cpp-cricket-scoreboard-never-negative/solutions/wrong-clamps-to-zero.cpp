#include <iostream>
using namespace std;

class Scoreboard {
    int total = 0;
    int no = 0;

    bool fits(int delta) const { return total + delta >= 0; }

public:
    bool change(int delta) {
        if (!fits(delta)) {
            no++;
            total = 0;
            return false;
        }
        total += delta;
        return true;
    }
    int runs() const { return total; }
    int refused() const { return no; }
};

int main() {
    int q;
    cin >> q;
    Scoreboard first, second;
    while (q--) {
        int team, delta;
        cin >> team >> delta;
        Scoreboard& board = team == 1 ? first : second;
        bool ok = board.change(delta);
        cout << (ok ? "OK " : "NO ") << board.runs() << '\n';
    }
    cout << first.runs() << ' ' << second.runs() << ' ' << first.refused() << ' ' << second.refused() << '\n';
    return 0;
}
