#include <bits/stdc++.h>
using namespace std;

// Return the smallest total number of stretches with sum t that lie inside one of k blocks.
long long fewestInquiries(int n, int k, long long t, const vector<int>& a) {
    vector<long long> total(n + 1, 0);
    for (int i = 0; i < n; i++) total[i + 1] = total[i] + a[i];
    vector<long long> keys = total;
    sort(keys.begin(), keys.end());
    keys.erase(unique(keys.begin(), keys.end()), keys.end());
    int spare = keys.size();
    auto id = [&](long long v) {
        auto it = lower_bound(keys.begin(), keys.end(), v);
        return it != keys.end() && *it == v ? (int)(it - keys.begin()) : spare;
    };
    vector<int> own(n + 1), down(n + 1), up(n + 1), have(spare + 1, 0);
    for (int i = 0; i <= n; i++) own[i] = id(total[i]), down[i] = id(total[i] - t), up[i] = id(total[i] + t);
    int left = 0, right = 0;
    long long cost = 0;
    const long long inf = 1LL << 60;
    vector<long long> best(n + 1, inf), nxt(n + 1, inf);
    best[0] = 0;
    for (int m = 1; m <= k; m++) {
        nxt.assign(n + 1, inf);
        vector<array<int, 4>> todo = {{m, n, m - 1, n - 1}};
        while (!todo.empty()) {
            auto [lo, hi, from, to] = todo.back();
            todo.pop_back();
            int mid = (lo + hi) / 2;
            int last = to < mid - 1 ? to : mid - 1;
            while (left > from) left--, cost += have[up[left]], have[own[left]]++;
            while (right < mid + 1) cost += have[down[right]], have[own[right]]++, right++;
            while (right > mid + 1) right--, have[own[right]]--, cost -= have[down[right]];
            while (left < from) have[own[left]]--, cost -= have[up[left]], left++;
            long long value = inf;
            int cut = from;
            for (int i = from; i <= last; i++) {
                long long here = best[i] + cost;
                if (here < value) value = here, cut = i;  // viz: take
                have[own[left]]--, cost -= have[up[left]], left++;
            }
            nxt[mid] = value;
            if (lo < mid) todo.push_back({lo, mid - 1, from, cut});
            if (mid < hi) todo.push_back({mid + 1, hi, cut, to});
        }
        best = nxt;
    }
    return best[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long t;
    cin >> n >> k >> t;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << fewestInquiries(n, k, t, a) << '\n';
    return 0;
}
