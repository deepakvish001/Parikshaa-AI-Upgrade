#include <bits/stdc++.h>
using namespace std;

// Bug: checks "is slot 1 empty?" before "is x already candidate 2?". When slot 1 empties, a vote for
// candidate 2 is put into slot 1 too, so both slots hold the same id: it is printed twice, and the
// other real winner can be pushed out.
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
        else if (k1 == 0) { c1 = x; k1 = 1; }
        else if (x == c2) k2++;
        else if (k2 == 0) { c2 = x; k2 = 1; }
        else { k1--; k2--; }
    }
    vector<int> w;
    for (int c : {c1, c2}) {
        if (c == 0) continue;
        long long real = 0;
        for (int x : votes) if (x == c) real++;
        if (3 * real > n) w.push_back(c);
    }
    sort(w.begin(), w.end());
    if (w.empty()) cout << -1 << '\n';
    else {
        for (size_t i = 0; i < w.size(); i++) cout << (i ? " " : "") << w[i];
        cout << '\n';
    }
    return 0;
}
