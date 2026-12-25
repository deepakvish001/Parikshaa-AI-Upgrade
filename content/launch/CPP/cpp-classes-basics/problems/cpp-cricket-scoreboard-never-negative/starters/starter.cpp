#include <iostream>
using namespace std;

// Write the class Scoreboard here.
class Scoreboard {
public:
    bool change(int delta) { return false; }
    int runs() const { return 0; }
    int refused() const { return 0; }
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
