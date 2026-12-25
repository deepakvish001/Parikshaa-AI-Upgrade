#include <bits/stdc++.h>
using namespace std;

long long solveFee(const vector<int>& a, long long fee) {
    const long long M = 65536, NEG = -(1LL << 62);
    long long cost = fee * M + 1, best;
    int n = a.size();
    long long fr = 0, run = NEG;
    for (int i = 1; i < n; i++) {
        long long nf = max(fr, run);
        run = max(run, fr - cost) + a[i] * M;
        fr = nf;
    }
    best = max(fr, run);
    fr = NEG;
    run = a[0] * M - cost;
    for (int i = 1; i < n; i++) {
        long long nf = max(fr, run);
        run = max(run, fr - cost) + a[i] * M;
        fr = nf;
    }
    best = max(best, fr);
    long long first = a[0] * M;
    fr = NEG;
    run = NEG;
    for (int i = 1; i < n; i++) {
        long long nf = max({fr, run, first});
        run = max(run, fr - cost) + a[i] * M;
        fr = nf;
        first += a[i] * M;
    }
    return max(best, run);
}
// Return the best profit with exactly k runs on the ring a[0..n-1].
long long bestRuns(int n, int k, const vector<int>& a) {
    const long long M = 65536;
    long long total = 0;
    for (int x : a) total += abs(x);
    long long low = -total - 1, high = total + 1;
    while (low < high) {
        long long mid = low + (high - low) / 2;
        long long score = solveFee(a, mid);  // viz: fee
        long long value = (score + M - 1) >> 16;
        long long runs = value * M - score;
        if (runs <= k) high = mid;
        else low = mid + 1;
    }
    long long value = (solveFee(a, low) + M - 1) >> 16;
    return value + low * k;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << bestRuns(n, k, a) << '\n';
    return 0;
}
