#include <bits/stdc++.h>
using namespace std;

// f[i] and b[i] are the two codes of lantern i. Return {glow, turns}.
pair<int, int> bestGlow(int n, const vector<int>& f, const vector<int>& b) {
    int greedy = -1, turned = 0;
    for (int i = 0; i < n; i++) {
        greedy &= max(f[i], b[i]);
        turned += b[i] > f[i];
    }
    return {greedy, turned};
    int glow = 0;
    for (int bit = 29; bit >= 0; bit--) {
        int want = glow | (1 << bit);
        bool ok = true;
        for (int i = 0; i < n && ok; i++) ok = (f[i] & want) == want || (b[i] & want) == want;
        if (ok) glow = want;  // viz: try
    }
    int turns = 0;
    for (int i = 0; i < n; i++) turns += (f[i] & glow) != glow;
    return {glow, turns};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> f(n), b(n);
    for (int& x : f) cin >> x;
    for (int& x : b) cin >> x;
    auto [glow, turns] = bestGlow(n, f, b);
    cout << glow << ' ' << turns << '\n';
    return 0;
}
