#include <bits/stdc++.h>
using namespace std;

// t[0..n-1] are the stone times. Return the smallest total, or -1.
long long cheapestCrossing(int n, const vector<long long>& t) {
    const long long INF = LLONG_MAX / 4;
    vector<array<long long, 4>> best(n + 2, {INF, INF, INF, INF});
    best[0][0] = 0;
    long long low = 0;
    for (int p = 1; p <= n + 1; p++) {
        long long c = p <= n ? t[p - 1] : 0;
        if (c >= 0)
            for (int j = 1; j <= min(3, p); j++)
                for (int k = 0; k < 4; k++)
                    if (k != j) best[p][j] = min(best[p][j], best[p - j][k] + c);
        low = *min_element(best[p].begin(), best[p].end());  // viz: stone
    }
    return low >= INF / 2 ? -1 : (int)low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> t(n);
    for (auto& x : t) cin >> x;
    cout << cheapestCrossing(n, t) << '\n';
    return 0;
}
