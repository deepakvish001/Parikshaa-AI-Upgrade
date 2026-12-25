#include <bits/stdc++.h>
using namespace std;

// Return the smallest possible sum of merge days.
long long minTotalDays(const vector<int>& d, const vector<int>& g, const vector<int>& need, const vector<int>& r) {
    int n = d.size();
    int size = 1 << n;
    vector<int> one(size, 0), two(size, 0);
    for (size_t t = 0; t < r.size(); t++) (need[t] == 1 ? one : two)[r[t]]++;
    for (int bit = 0; bit < n; bit++)
        for (int s = 0; s < size; s++)
            if (s >> bit & 1) {
                one[s] += one[s ^ (1 << bit)];
                two[s] += two[s ^ (1 << bit)];
            }
    vector<int> waiting(size);
    for (int done = 0; done < size; done++) {
        int outside = size - 1 - done;
        int total = one[outside] + two[outside];
        for (int i = 0; i < n; i++)
            if (done >> i & 1) total += two[outside | (1 << i)] - two[outside];
        waiting[done] = total;
    }
    const long long FAR = 1LL << 62;
    vector<long long> best(size, FAR);
    best[0] = 0;
    for (int done = 0; done + 1 < size; done++) {
        if (best[done] == FAR) continue;
        long long pending = waiting[done];  // viz: state
        for (int i = 0; i < n; i++) {
            if (done >> i & 1 || (g[i] & done) != g[i]) continue;
            long long value = best[done] + d[i] * pending;
            int next = done | (1 << i);
            if (value < best[next]) best[next] = value;
        }
    }
    return (int)best[size - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> d(n), g(n), need(m), r(m);
    for (int& v : d) cin >> v;
    for (int& v : g) cin >> v;
    for (int t = 0; t < m; t++) cin >> need[t] >> r[t];
    cout << minTotalDays(d, g, need, r) << '\n';
    return 0;
}
