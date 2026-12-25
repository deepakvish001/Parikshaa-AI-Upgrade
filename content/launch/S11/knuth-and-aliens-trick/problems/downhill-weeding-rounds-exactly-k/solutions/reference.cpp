#include <bits/stdc++.h>
using namespace std;

pair<long long, long long> solveFee(int n, const vector<int>& p, const vector<int>& a, long long fee) {
    const long long big = 1 << 17;
    long long cost = fee * big + 1;
    vector<long long> total(n + 1, 0), grow(n + 1, -cost);
    for (int v = n; v >= 1; v--) {
        long long below = total[v];
        long long start = a[v] * big + below + grow[v];
        long long best = start > below ? start : below;
        int up = p[v];
        total[up] += best;
        grow[up] = start - best > grow[up] ? start - best : grow[up];
    }
    long long score = total[0];
    long long runs = ((-score) % big + big) % big;
    return {(score + runs) / big, runs};
}

// p and a are indexed from 1; p[i] is for i = 2..n. Return the best profit.
long long bestRounds(int n, int k, const vector<int>& p, const vector<int>& a) {
    long long low = -100000000, high = 100000000;
    while (low < high) {
        long long mid = low + (high - low) / 2;
        long long runs = solveFee(n, p, a, mid).second;  // viz: fee
        if (runs <= k) high = mid;
        else low = mid + 1;
    }
    return solveFee(n, p, a, low).first + low * k;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n + 1, 0), p(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> a[i];
    for (int i = 2; i <= n; i++) cin >> p[i];
    cout << bestRounds(n, k, p, a) << '\n';
    return 0;
}
