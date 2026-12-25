#include <bits/stdc++.h>
using namespace std;

// piece i takes t[i] hours (twice that for trainees) and fines w[i] per hour. Return the smallest total.
long long leastFine(int n, const vector<int>& t, const vector<int>& w) {
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int x, int y) { return t[x] * w[y] < t[y] * w[x]; });
    const long long big = LLONG_MAX / 4;
    vector<long long> best(1, 0);
    int total = 0;
    for (int i : order) {
        int d = t[i], c = w[i];
        vector<long long> nxt(total + d + 1, big);
        for (int a = 0; a <= total; a++) {
            long long v = best[a];
            if (v == big) continue;
            nxt[a + d] = min(nxt[a + d], v + 1LL * c * (a + d));
            nxt[a] = min(nxt[a], v + 2LL * c * (total - a + d));
        }
        best.swap(nxt);
        total += d;  // viz: piece
    }
    return *min_element(best.begin(), best.end());
}

int main() {
    int n;
    cin >> n;
    vector<int> t(n), w(n);
    for (int i = 0; i < n; i++) cin >> t[i] >> w[i];
    cout << leastFine(n, t, w) << '\n';
    return 0;
}
