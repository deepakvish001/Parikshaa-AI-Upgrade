#include <bits/stdc++.h>
using namespace std;

const long long BASE = 1 << 16, NONE = -(1LL << 61);

// Best doubled value * BASE + used farms when every pair pays the fee.
// e, o: an even or odd number of children look for a partner here;
// e2, o2: the same, and one grandchild will be the partner of this farm.
long long solve(int n, const vector<int>& gain, const vector<int>& parent, const vector<int>& toll, long long fee) {
    struct State {
        long long e = 0, o = NONE, e2 = NONE, o2 = NONE;
    };
    vector<State> state(n + 1);
    for (int v = n; v > 1; v--) {
        State s = state[v], &p = state[parent[v]], q = p;
        long long own = (2 * gain[v] - fee) * BASE + 1, road = 2 * toll[v] * BASE;
        long long done = max(s.e, max(s.o, s.e2) + own);
        long long seek = s.e + own - road;
        long long child = max(s.o, s.o2 + own) - road;
        p.e = max(q.e + done, q.o + seek);
        p.o = max({q.o + done, q.e + seek, NONE});
        p.e2 = max({q.e2 + done, q.o2 + seek, q.e + child, NONE});
        p.o2 = max({q.o2 + done, q.e2 + seek, q.o + child, NONE});
    }
    return max(state[1].e, max(state[1].o, state[1].e2) + (2 * gain[1] - fee) * BASE + 1);
}

// Lists are 1-based. Return the largest total of exactly k pairs.
long long bestPairs(int n, int k, const vector<int>& gain, const vector<int>& parent, const vector<int>& toll) {
    long long lo = 0, hi = 0;
    for (int v = 1; v <= n; v++) {
        lo -= 2 * toll[v];
        hi = max(hi, 2LL * gain[v] + 1);
    }
    while (hi - lo > 1) {
        long long fee = lo + (hi - lo) / 2;
        long long pairs = solve(n, gain, parent, toll, fee) % BASE / 2;  // viz: try
        if (pairs >= k) lo = fee;
        else hi = fee;
    }
    long long got = solve(n, gain, parent, toll, lo);
    return (got / BASE + 2 * lo * (got % BASE / 2)) / 2;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> gain(n + 1), parent(n + 1), toll(n + 1);
    for (int i = 1; i <= n; i++) cin >> gain[i];
    for (int i = 2; i <= n; i++) cin >> parent[i] >> toll[i];
    cout << bestPairs(n, k, gain, parent, toll) << '\n';
    return 0;
}
