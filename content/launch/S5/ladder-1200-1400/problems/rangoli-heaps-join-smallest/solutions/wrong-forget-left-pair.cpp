#include <bits/stdc++.h>
using namespace std;

// Wrong: after a join it pushes only the new pair with the RIGHT neighbour. The pair of the
// new heap with its LEFT neighbour never enters the heap with its new sum; the only entry for
// that pair is the old, stale one, so that pair is never joined at the right moment.
int main() {
    int n;
    cin >> n;
    vector<long long> val(n);
    for (auto& x : val) cin >> x;
    vector<int> prv(n), nxt(n);
    for (int i = 0; i < n; i++) {
        prv[i] = i - 1;
        nxt[i] = (i + 1 < n) ? i + 1 : -1;
    }
    vector<bool> alive(n, true);
    priority_queue<tuple<long long, int, int>, vector<tuple<long long, int, int>>, greater<>> heap;
    for (int i = 0; i + 1 < n; i++) heap.push({val[i] + val[i + 1], i, i + 1});
    long long total = 0;
    int joins = 0;
    while (joins < n - 1 && !heap.empty()) {
        auto [s, l, r] = heap.top();
        heap.pop();
        if (!alive[l] || !alive[r] || nxt[l] != r || val[l] + val[r] != s) continue;
        val[l] = s;
        alive[r] = false;
        nxt[l] = nxt[r];
        if (nxt[r] != -1) prv[nxt[r]] = l;
        total += s;
        joins++;
        if (nxt[l] != -1) heap.push({s + val[nxt[l]], l, nxt[l]});
    }
    cout << total << '\n';
    return 0;
}
