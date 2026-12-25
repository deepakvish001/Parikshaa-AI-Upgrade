#include <bits/stdc++.h>
using namespace std;

struct Result {
    long long catches, minute, c;
};

Result bestGiveUp(long long limit, const vector<int>& need) {
    int n = need.size();
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return need[a] < need[b]; });
    vector<long long> cnt(n + 1), tot(n + 1);
    int top = 1;
    while (top * 2 <= n) top *= 2;
    Result best{0, 0, 0};
    int at = 0;
    while (at < n) {
        long long c = need[order[at]];
        for (; at < n && need[order[at]] == c; at++)
            for (int i = order[at] + 1; i <= n; i += i & -i) cnt[i]++, tot[i] += c;
        long long caught = 0, used = 0;
        int pos = 0;
        for (int step = top; step; step /= 2) {
            int q = pos + step;
            if (q <= n && used + tot[q] + c * (q - caught - cnt[q]) <= limit) pos = q, caught += cnt[q], used += tot[q];
        }
        if (caught && caught >= best.catches) {
            long long before = 0, spent = 0;
            int i = 0;
            for (int step = top; step; step /= 2) {
                int q = i + step;
                if (q <= n && before + cnt[q] < caught) i = q, before += cnt[q], spent += tot[q];
            }
            long long last = spent + need[i] + c * (i - before);
            if (caught > best.catches || last < best.minute) best = {caught, last, c};
        }
        long long here = caught;  // viz: cap
        (void)here;
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long limit;
    cin >> n >> limit;
    vector<int> need(n);
    for (int& t : need) cin >> t;
    Result r = bestGiveUp(limit, need);
    cout << r.catches << ' ' << r.minute << ' ' << r.c << '\n';
    return 0;
}
