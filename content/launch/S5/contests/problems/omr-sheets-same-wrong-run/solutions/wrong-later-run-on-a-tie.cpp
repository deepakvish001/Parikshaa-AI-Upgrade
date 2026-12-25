#include <bits/stdc++.h>
using namespace std;

// key, a and b have length q. Return {matches, first, last}.
array<int, 3> longestRun(int q, const string& key, const string& a, const string& b) {
    array<int, 3> best = {0, 0, 0};
    int matches = 0, first = 0;
    for (int i = 0; i < q; i++) {
        if (a[i] == '-' || b[i] == '-') continue;
        if (a[i] == b[i] && a[i] != key[i]) {
            if (matches == 0) first = i + 1;
            matches++;  // viz: match
            if (matches >= best[0] && matches > 0) best = {matches, first, i + 1};
        } else {
            matches = 0;  // viz: stop
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    string key, a, b;
    cin >> q >> key >> a >> b;
    array<int, 3> best = longestRun(q, key, a, b);
    cout << best[0] << ' ' << best[1] << ' ' << best[2] << '\n';
    return 0;
}
