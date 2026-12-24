#include <bits/stdc++.h>
using namespace std;

// Return the most strips used by two borders of equal length, 0 if none.
int mostStrips(int n, const vector<int>& s) {
    int total = accumulate(s.begin(), s.end(), 0);
    vector<int> best(total + 1, -1);
    best[0] = 0;
    for (int x : s) {
        vector<int> nxt = best;
        for (int d = 0; d <= total; d++) {
            if (best[d] < 0) continue;
            if (d + x <= total) nxt[d + x] = max(nxt[d + x], best[d] + 1);
            int e = abs(d - x);
            if (e <= total) nxt[e] = max(nxt[e], best[d] + 1);
        }
        best = nxt;  // viz: strip
    }
    return best[0];
}

int main() {
    int n;
    cin >> n;
    vector<int> s(n);
    for (int& x : s) cin >> x;
    cout << mostStrips(n, s) << '\n';
    return 0;
}
