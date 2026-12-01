#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every family it looks at every hall and keeps the cheapest one that
// is big enough. That is n steps per question: about 4.1 * 10^9 steps for 5.5 * 10^4 halls and
// 7.5 * 10^4 families.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> c(n), r(n);
    for (int i = 0; i < n; i++) cin >> c[i] >> r[i];
    string out;
    while (q--) {
        int g;
        cin >> g;
        int best = -1;
        for (int i = 0; i < n; i++) {
            if (c[i] >= g && (best == -1 || r[i] < best)) best = r[i];
        }
        out += to_string(best);
        out += '\n';
    }
    cout << out;
    return 0;
}
