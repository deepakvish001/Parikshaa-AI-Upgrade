#include <bits/stdc++.h>
using namespace std;

// Return the largest total points within T minutes.
long long bestScore(int T, const vector<int>& a, const vector<int>& p, const vector<int>& b, const vector<int>& q) {
    vector<long long> best(T + 1, 0);
    long long score = 0;
    for (size_t i = 0; i < a.size(); i++) {
        for (int t = T; t >= a[i]; t--) {
            best[t] = max(best[t], best[t - a[i]] + p[i]);
            if (t >= b[i]) best[t] = max(best[t], best[t - b[i]] + q[i]);
        }
        score = best[T];  // viz: mission
    }
    return score;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, T;
    cin >> n >> T;
    vector<int> a(n), p(n), b(n), q(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> p[i] >> b[i] >> q[i];
    cout << bestScore(T, a, p, b, q) << '\n';
    return 0;
}
