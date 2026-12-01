#include <bits/stdc++.h>
using namespace std;

// Total carrying cost of joining the row until one heap is left. Sums of weights reach about
// 10^11 and the total about 10^16, so everything is long long.
long long joinCost(vector<long long> val) {
    int n = val.size();
    // The row is a doubly linked list over indexes; a joined heap keeps the left index.
    vector<int> prv(n), nxt(n);
    for (int i = 0; i < n; i++) {
        prv[i] = i - 1;
        nxt[i] = (i + 1 < n) ? i + 1 : -1;
    }
    vector<bool> alive(n, true);
    // Min-heap of (sum, left, right): greater<> turns C++'s max-heap into a min-heap, and the
    // tuple order breaks ties in sum by the smaller left index (the leftmost pair).
    priority_queue<tuple<long long, int, int>, vector<tuple<long long, int, int>>, greater<>> heap;
    for (int i = 0; i + 1 < n; i++) heap.push({val[i] + val[i + 1], i, i + 1});
    long long total = 0;
    int joins = 0;
    while (joins < n - 1) {
        auto [s, l, r] = heap.top();
        heap.pop();
        if (!alive[l] || !alive[r] || nxt[l] != r || val[l] + val[r] != s) {
            continue;  // viz: stale
        }
        val[l] = s;
        alive[r] = false;
        nxt[l] = nxt[r];
        if (nxt[r] != -1) prv[nxt[r]] = l;
        total += s;
        joins++;  // viz: join
        if (prv[l] != -1) heap.push({val[prv[l]] + s, prv[l], l});
        if (nxt[l] != -1) heap.push({s + val[nxt[l]], l, nxt[l]});
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> w(n);
    for (auto& x : w) cin >> x;
    cout << joinCost(w) << '\n';
    return 0;
}
