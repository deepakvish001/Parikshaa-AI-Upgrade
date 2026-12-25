#include <bits/stdc++.h>
using namespace std;

// Return the largest total of exactly k firings. It is called only when they fit.
long long bestFirings(const vector<int>& v, int k, int lo, int hi, int c) {
    int n = v.size();
    const long long unit = 1 << 16;
    vector<long long> prefix(n + 1, 0), best(n + 1, 0), key(n + 1, 0);
    vector<int> window(n + 1, 0);
    long long limit = 1;
    for (int i = 0; i < n; i++) {
        prefix[i + 1] = prefix[i] + v[i] * unit;
        limit += abs(v[i]);
    }
    auto run = [&](long long price) {
        long long bonus = 1 - price * unit;
        int head = 0, tail = 0;
        for (int i = 1; i <= n; i++) {
            long long top = best[i - 1];
            int s = i - lo;
            if (s >= 0) {
                key[s] = best[s > c ? s - c : 0] - prefix[s];
                while (tail > head && key[window[tail - 1]] <= key[s]) tail--;
                window[tail++] = s;
            }
            if (tail > head && window[head] < i - hi) head++;
            if (tail > head) top = std::max(top, key[window[head]] + prefix[i] + bonus);
            best[i] = top;
        }
        return best[n];
    };
    long long low = -limit, high = limit;
    while (low < high) {
        long long mid = low + (high - low + 1) / 2;
        long long used = run(mid) & (unit - 1);  // viz: price
        if (used >= k) low = mid;
        else high = mid - 1;
    }
    long long last = run(low);
    return (last - (last & (unit - 1))) / unit + low * k;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, lo, hi, c;
    cin >> n >> k >> lo >> hi >> c;
    vector<int> v(n);
    for (int& x : v) cin >> x;
    if ((long long)k * lo + (long long)(k - 1) * c > n) cout << "impossible\n";
    else cout << bestFirings(v, k, lo, hi, c) << '\n';
    return 0;
}
