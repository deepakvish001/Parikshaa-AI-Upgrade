#include <bits/stdc++.h>
using namespace std;

// Return true if some packets weigh exactly t.
bool canSow(int n, int t, const vector<int>& w) {
    vector<char> can(t + 1, 0);
    can[0] = 1;
    for (int x : w) {
        for (int s = t; s >= x; s--) {
            can[s] = can[s] || can[s - x];  // viz: add
        }
    }
    return can[t];
}

int main() {
    int n, t;
    cin >> n >> t;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    cout << (canSow(n, t, w) ? "yes" : "no") << '\n';
    return 0;
}
