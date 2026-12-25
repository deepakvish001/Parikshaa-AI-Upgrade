#include <iostream>
using namespace std;

struct Innings {
    int runs, balls;
};

bool operator<(const Innings& a, const Innings& b) {
    if (a.runs != b.runs) return a.runs < b.runs;
    return a.balls > b.balls;
}

bool operator==(const Innings& a, const Innings& b) {
    return a.runs == b.runs && a.balls == b.balls;
}

int main() {
    int n;
    cin >> n;
    Innings first;
    cin >> first.runs >> first.balls;
    Innings best = first;
    int at = 1;
    for (int i = 2; i <= n; i++) {
        Innings cur;
        cin >> cur.runs >> cur.balls;
        if (best < cur) {
            cout << "better";
            best = cur;
            at = i;
        } else if (cur < best) {
            cout << "worse";
        } else if (cur == best) {
            cout << "same";
        } else {
            cout << "unclear";
        }
        cout << ' ' << (cur == first ? "yes" : "no") << '\n';
    }
    cout << "best " << at << '\n';
    return 0;
}
