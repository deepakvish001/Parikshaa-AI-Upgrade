#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> b(n);
    for (auto &x : b) cin >> x;
    unordered_map<long long, int> cnt;   // change -> how many neighbour pairs have it
    cnt.reserve(2 * n + 1);
    for (int i = 0; i + 1 < n; i++) {
        long long d = b[i + 1] - b[i];
        cnt[d]++;   // viz: diff
    }
    long long best = 0;
    int bestCnt = 0;
    for (auto &[d, c] : cnt) {
        if (c > bestCnt || (c == bestCnt && d < best)) {
            best = d; bestCnt = c;   // viz: best
        }
    }
    cout << best << " " << bestCnt << "\n";
    return 0;
}
