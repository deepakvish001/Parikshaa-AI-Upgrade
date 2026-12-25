#include <functional>
#include <iostream>
using namespace std;

auto makeScorer(int& total, const int& bonus) {
    return [&total, bonus, balls = 0](int runs) mutable {
        total += runs;
        if (runs == 4 || runs == 6) total += bonus;
        static int taken = 0;
        taken++;
        return taken + balls;
    };
}

int main() {
    int q, bonus;
    cin >> q >> bonus;
    int total = 0;
    function<int(int)> slot[4];
    for (int s = 1; s <= 3; s++) slot[s] = makeScorer(total, bonus);
    while (q--) {
        char op;
        cin >> op;
        if (op == 'H') {
            int s, r;
            cin >> s >> r;
            int balls = slot[s](r);
            cout << total << ' ' << balls << '\n';
            continue;
        }
        int x;
        cin >> x;
        if (op == 'E') total += x;
        else if (op == 'B') bonus = x;
        else if (op == 'N') slot[x] = makeScorer(total, bonus);
        else {
            int b;
            cin >> b;
            slot[b] = function<int(int)>(slot[x]);
        }
        cout << total << '\n';
    }
}
