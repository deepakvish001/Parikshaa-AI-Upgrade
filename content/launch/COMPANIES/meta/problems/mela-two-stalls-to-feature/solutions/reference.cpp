#include <bits/stdc++.h>
using namespace std;

// Stalls are 1..n. Return {score, i, j}, or {0, 0, 0} if no pair is allowed.
array<long long, 3> bestPair(int n, int g, long long c, const vector<long long>& rating, const vector<int>& kind) {
    long long top = LLONG_MIN, other = LLONG_MIN;
    int topKind = 0, topAt = 0, otherAt = 0;
    array<long long, 3> best = {0, 0, 0};
    for (int j = g + 1; j <= n; j++) {
        int i = j - g;
        long long key = rating[i] + c * i;
        if (kind[i] == topKind) {
            if (key > top) { top = key; topAt = i; }  // viz: add
        } else if (key > top) {
            other = top; otherAt = topAt;
            top = key; topKind = kind[i]; topAt = i;  // viz: add2
        } else if (key > other) {
            other = key; otherAt = i;  // viz: add3
        }
        long long left = kind[j] != topKind ? top : other;
        int at = kind[j] != topKind ? topAt : otherAt;
        if (at) {
            long long score = left + rating[j] - c * j;  // viz: score
            if (best[1] == 0 || score > best[0]) best = {score, at, j};
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, g;
    long long c;
    cin >> n >> g >> c;
    vector<long long> rating(n + 1, 0);
    vector<int> kind(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> rating[i];
    for (int i = 1; i <= n; i++) cin >> kind[i];
    auto best = bestPair(n, g, c, rating, kind);
    if (best[1] == 0) cout << "NONE\n";
    else cout << best[0] << ' ' << best[1] << ' ' << best[2] << '\n';
    return 0;
}
