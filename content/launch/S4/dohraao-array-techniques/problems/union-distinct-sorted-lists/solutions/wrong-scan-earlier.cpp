#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: for every score it looks back through all earlier scores of
// both lists to see if it was already counted. About (n + m)^2 / 2 = 7 * 10^9 checks when all
// 1.2 * 10^5 scores are different.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> c(n + m);
    for (auto& v : c) cin >> v;
    long long count = 0;
    for (int k = 0; k < n + m; k++) {
        bool seen = false;
        for (int e = 0; e < k; e++)
            if (c[e] == c[k]) {
                seen = true;
                break;
            }
        if (!seen) count++;
    }
    cout << count << "\n";
    return 0;
}
