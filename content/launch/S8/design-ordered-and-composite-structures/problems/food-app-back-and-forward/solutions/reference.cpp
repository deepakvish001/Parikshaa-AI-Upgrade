#include <bits/stdc++.h>
using namespace std;

class ScreenTrail {
    vector<int> pages;
    int at = 0;

public:
    ScreenTrail(int home) : pages{home} {}
    int visit(int page) {
        if (page != pages[at]) {
            pages.resize(at + 1);
            pages.push_back(page);
            at++;
        }
        return pages[at];  // viz: visit
    }
    int back(int steps) {
        at = max(0, at - steps);
        return pages[at];  // viz: back
    }
    int forward(int steps) {
        at = min((int)pages.size() - 1, at + steps);
        return pages[at];  // viz: fwd
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q, home;
    cin >> q >> home;
    ScreenTrail trail(home);
    while (q--) {
        char op;
        int x;
        cin >> op >> x;
        cout << (op == 'V' ? trail.visit(x) : op == 'B' ? trail.back(x) : trail.forward(x)) << '\n';
    }
    return 0;
}
