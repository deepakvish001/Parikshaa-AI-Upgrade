#include <bits/stdc++.h>
using namespace std;

// Returns {work(m), work(m + 1)}. On every level of the tree the piles have only
// two neighbouring sizes, so the two values travel together. Depth is about log2(m) <= 57.
// The biggest answer (n = 10^17) is about 5.66 * 10^18: it fits in long long (max about 9.22 * 10^18).
pair<long long, long long> workPair(long long m) {
    if (m == 1) {
        pair<long long, long long> result = {0, 2};  // viz: base
        return result;
    }
    long long h = m / 2;
    // Leap of faith: workPair(h) already gives work(h) and work(h + 1).
    pair<long long, long long> sub = workPair(h);
    long long a = sub.first, b = sub.second;
    long long lo, hi;
    if (m % 2 == 0) {
        // m = 2h splits into h + h; m + 1 = 2h + 1 splits into h + (h + 1).
        lo = m + 2 * a;
        hi = m + 1 + a + b;
    } else {
        // m = 2h + 1 splits into h + (h + 1); m + 1 = 2h + 2 splits into (h + 1) + (h + 1).
        lo = m + a + b;
        hi = m + 1 + 2 * b;
    }
    pair<long long, long long> result = {lo, hi};  // viz: combine
    return result;
}

long long mergeWork(long long n) {
    return workPair(n).first;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        long long n;
        cin >> n;
        out += to_string(mergeWork(n));
        out += '\n';
    }
    cout << out;
    return 0;
}
