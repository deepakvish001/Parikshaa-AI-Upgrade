#include <bits/stdc++.h>
using namespace std;

// c[0..n-1] is the water of each field around the ring. Return the least total wear.
static int N, K;
static vector<long long> pre, prv, cur;
static vector<int> pk;
static long long answer_;
static int base_, firstAt;

static void layer(int lo, int hi, int a, int b) {
    if (lo > hi) return;
    int mid = (lo + hi) / 2, cut = a;
    long long best = -1;
    for (int j = a; j <= b && j < mid; j++) {
        long long value = prv[j - base_] + (pre[mid] - pre[j]) * (pre[mid] - pre[j]);
        if (best < 0 || value < best) { best = value; cut = j; }
    }
cur[mid - firstAt] = best;  // viz: fill
    pk[mid - firstAt] = cut;
    layer(lo, mid - 1, a, cut);
    layer(mid + 1, hi, cut, b);
}

static vector<int> solve(int start, const vector<int>& low, const vector<int>& high) {
    vector<vector<int>> picks(K + 1);
    vector<int> from(K + 1);
    prv.assign(1, 0);
    base_ = start;
    for (int gate = 1; gate <= K; gate++) {
        int first = gate == K ? start + N : max(low[gate], start + gate);
        int last = gate == K ? start + N : min(high[gate], start + N - K + gate);
        cur.assign(last - first + 1, 0);
        pk.assign(last - first + 1, 0);
        firstAt = first;
        layer(first, last, base_, base_ + (int)prv.size() - 1);
        picks[gate] = pk;
        from[gate] = first;
        prv = cur;
        base_ = first;
    }
    answer_ = min(answer_, prv[0]);
    vector<int> cuts(K + 1, start);
    int at = start + N;
    cuts[K] = at;
    for (int gate = K; gate > 1; gate--) {
        at = picks[gate][at - from[gate]];
        cuts[gate - 1] = at;
    }
    return cuts;
}

static void between(int s, int t, const vector<int>& low, const vector<int>& high) {
    if (t - s < 2) return;
    int mid = (s + t) / 2;
    vector<int> cuts = solve(mid, low, high);
    between(s, mid, low, cuts);
    between(mid, t, cuts, high);
}

long long leastWear(int n, int k, const vector<int>& c) {
    N = n;
    K = k;
    pre.assign(2 * n + 1, 0);
    for (int i = 0; i < 2 * n; i++) pre[i + 1] = pre[i] + c[i % n];
    answer_ = LLONG_MAX;
    vector<int> none(k + 1, 0), all(k + 1, 2 * n);
    vector<int> zero = solve(0, none, all);
    if (k > 1) {
        int end = zero[1];
        vector<int> other = solve(end, none, all);
        between(0, end, zero, other);
    }
    return answer_;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> c(n);
    for (int& x : c) cin >> x;
    cout << leastWear(n, k, c) << '\n';
    return 0;
}
