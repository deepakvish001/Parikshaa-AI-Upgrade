#include <bits/stdc++.h>
using namespace std;

// Batches finished by minute T, stopping as soon as there are P: the count stays below
// P + 10^9, far inside long long, whatever T is.
long long batchesUpTo(const vector<long long>& t, long long T, long long P) {
    long long got = 0;
    for (long long x : t) {
        got += T / x;
        if (got >= P) return got;
    }
    return got;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long P;
    cin >> n >> P;
    vector<long long> t(n);
    for (auto& x : t) cin >> x;
    // "first true": the smallest T with batchesUpTo(T) >= P
    long long lo = 1;
    long long hi = *min_element(t.begin(), t.end()) * P;   // <= 10^18: the fastest machine alone is enough
    long long ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long got = batchesUpTo(t, mid, P);   // viz: probe
        if (got >= P) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    cout << ans << '\n';
    return 0;
}
