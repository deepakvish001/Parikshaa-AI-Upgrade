#include <bits/stdc++.h>
using namespace std;

long long bestEarning(int n, long long U, long long D, const vector<int>& h, const vector<long long>& w) {
    vector<int> widths(h);
    sort(widths.begin(), widths.end());
    widths.erase(unique(widths.begin(), widths.end()), widths.end());
    int m = widths.size();
    const long long NONE = -(1LL << 60);
    vector<long long> low(m + 1, NONE), high(m + 1, NONE);
    auto update = [&](vector<long long>& t, int i, long long v) {
        for (; i <= m; i += i & -i) t[i] = std::max(t[i], v);
    };
    auto query = [&](const vector<long long>& t, int i) {
        long long v = NONE;
        for (; i > 0; i -= i & -i) v = std::max(v, t[i]);
        return v;
    };
    long long answer = 0;
    for (int i = 0; i < n; i++) {
        int p = lower_bound(widths.begin(), widths.end(), h[i]) - widths.begin() + 1;
        long long narrower = query(low, p) - U * h[i];
        long long wider = query(high, m + 1 - p) + D * h[i];
        long long best = w[i] + std::max({0LL, narrower, wider});  // viz: take
        answer = std::max(answer, best);
        update(low, p, best + U * h[i]);
        update(high, m + 1 - p, best - D * h[i]);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long U, D;
    cin >> n >> U >> D;
    vector<int> h(n);
    vector<long long> w(n);
    for (auto& x : h) cin >> x;
    for (auto& x : w) cin >> x;
    cout << bestEarning(n, U, D, h, w) << '\n';
    return 0;
}
