#include <bits/stdc++.h>
using namespace std;

// Bug: trusts the 2 candidates left by the voting pass without counting their real votes. A candidate
// can survive the pass with fewer than n / 3 votes (or with no clear winner at all), and it is printed anyway.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> votes(n);
    for (int i = 0; i < n; i++) cin >> votes[i];
    int c1 = 0, k1 = 0, c2 = 0, k2 = 0;
    for (int x : votes) {
        if (x == c1) k1++;
        else if (x == c2) k2++;
        else if (k1 == 0) { c1 = x; k1 = 1; }
        else if (k2 == 0) { c2 = x; k2 = 1; }
        else { k1--; k2--; }
    }
    vector<int> w;
    if (k1 > 0) w.push_back(c1);
    if (k2 > 0) w.push_back(c2);
    sort(w.begin(), w.end());
    if (w.empty()) cout << -1 << '\n';
    else {
        for (size_t i = 0; i < w.size(); i++) cout << (i ? " " : "") << w[i];
        cout << '\n';
    }
    return 0;
}
