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
    {
        const long long none = LLONG_MIN / 4;
        vector<long long> prev(n + 1, 0), row(n + 1, none);
        for (int firing = 1; firing <= k; firing++) {
            int head = 0, tail = 0;
            row[0] = none;
            for (int i = 1; i <= n; i++) {
                row[i] = row[i - 1];
                int s = i - lo;
                if (s >= 0) {
                    long long before = firing == 1 ? 0 : (s >= c ? prev[s - c] : none);
                    key[s] = before - prefix[s];
                    while (tail > head && key[window[tail - 1]] <= key[s]) tail--;
                    window[tail++] = s;
                }
                if (tail > head && window[head] < i - hi) head++;
                if (tail > head && key[window[head]] > none / 2) row[i] = std::max(row[i], key[window[head]] + prefix[i]);
            }
            prev = row;
        }
        return prev[n] / unit;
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
