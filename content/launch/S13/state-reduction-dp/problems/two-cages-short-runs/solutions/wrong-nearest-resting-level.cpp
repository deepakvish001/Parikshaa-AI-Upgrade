#include <bits/stdc++.h>
using namespace std;

struct MinTree {
    int size;
    vector<long long> t;
    MinTree(int n) : size(n), t(2 * n, LLONG_MAX / 4) {}
    void put(int at, long long x) {
        for (t[at += size] = x; at > 1; at >>= 1) t[at >> 1] = min(t[at], t[at ^ 1]);
    }
    long long least(int lo, int hi) const {
        long long best = LLONG_MAX / 4;
        for (lo += size, hi += size; lo < hi; lo >>= 1, hi >>= 1) {
            if (lo & 1) best = min(best, t[lo++]);
            if (hi & 1) best = min(best, t[--hi]);
        }
        return best;
    }
};

// from and to are indexed 1..n. Return the smallest total travel.
long long leastTravel(int n, int limit, int p, int q, const vector<int>& from, const vector<int>& to) {
    const long long INF = LLONG_MAX / 4;
    vector<int> spots(to.begin() + 1, to.end());
    sort(spots.begin(), spots.end());
    spots.erase(unique(spots.begin(), spots.end()), spots.end());
    int size = spots.size();
    vector<int> where(n + 1);
    for (int i = 1; i <= n; i++) where[i] = lower_bound(spots.begin(), spots.end(), to[i]) - spots.begin();
    MinTree below(size), above(size);
    vector<int> newest(size, 0);  // the latest run start that left a cage at this level
    auto put = [&](int at, long long x) {
        below.put(at, x - spots[at]);
        above.put(at, x + spots[at]);
    };
    vector<long long> road(n + 1, 0), value(n + 1, INF);
    for (int i = 2; i <= n; i++) road[i] = road[i - 1] + abs(to[i - 1] - from[i]) + abs(from[i] - to[i]);
    long long load = abs(from[1] - to[1]);
    long long byA = abs(p - from[1]) + load, byB = abs(q - from[1]) + load;
    long long answer = n <= limit ? min(byA, byB) + road[n] : INF;
    for (int i = 2; i <= n; i++) {
        int k = i - limit - 1;
        if (k >= 2 && newest[where[k - 1]] == k) put(where[k - 1], INF);
        k = i - 1;
        if (k >= 2) {
            newest[where[k - 1]] = k;  // never worse than an older start at this level
            put(where[k - 1], value[k]);
        }
        int a = from[i];
        int cut = upper_bound(spots.begin(), spots.end(), a) - spots.begin();
        int lo = cut - 1, hi = cut;
        while (lo >= 0 && below.t[lo + size] > INF / 2) lo--;
        while (hi < size && above.t[hi + size] > INF / 2) hi++;
        long long best = INF;
        if (lo >= 0) best = min(best, below.t[lo + size] + a);
        if (hi < size) best = min(best, above.t[hi + size] - a);
        if (i - 1 <= limit) best = min({best, byA + abs(q - a), byB + abs(p - a)});
        value[i] = best + road[i - 1] + abs(a - to[i]) - road[i];  // viz: change
        if (n - i + 1 <= limit) answer = min(answer, value[i] + road[n]);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, limit, p, q;
    cin >> n >> limit >> p >> q;
    vector<int> from(n + 1), to(n + 1);
    for (int i = 1; i <= n; i++) cin >> from[i] >> to[i];
    cout << leastTravel(n, limit, p, q, from, to) << '\n';
    return 0;
}
