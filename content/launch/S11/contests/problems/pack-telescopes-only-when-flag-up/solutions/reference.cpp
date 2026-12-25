#include <bits/stdc++.h>
using namespace std;

// Telescopes are 1..n. Return the packing order, or an empty vector.
vector<int> packOrder(int n, const vector<int>& s, const vector<int>& u, const vector<int>& v) {
    vector<vector<int>> near(n + 1), after(n + 1);
    for (int i = 0; i < n; i++) {
        near[u[i]].push_back(v[i]);
        near[v[i]].push_back(u[i]);
    }
    vector<int> want(n + 1, 0), left(n + 1, 0), gone(n + 1, 0), wait(n + 1, 0), leaves;
    for (int i = 1; i <= n; i++) {
        want[i] = 1 - s[i - 1];
        left[i] = near[i].size();
        if (left[i] == 1) leaves.push_back(i);
    }
    auto before = [&](int a, int b) {
        after[a].push_back(b);
        wait[b]++;
    };
    for (size_t head = 0; head < leaves.size(); head++) {
        int a = leaves[head];
        gone[a] = 1;
        for (int b : near[a]) {
            if (gone[b]) continue;
            if (want[a]) before(b, a);
            else before(a, b), want[b] ^= 1;
            if (--left[b] == 1) leaves.push_back(b);  // viz: fix
        }
    }
    int start = 1;
    while (gone[start]) start++;
    vector<int> loop = {start};
    for (int last = 0, here = start;;) {
        int step = 0;
        for (int b : near[here])
            if (!gone[b] && b != last) {
                step = b;
                break;
            }
        if (step == start) break;
        loop.push_back(step);
        last = here;
        here = step;
    }
    bool allOdd = true;
    for (int a : loop) allOdd = allOdd && want[a];
    if (allOdd) return {};
    int forward = 0;
    vector<int> turns;
    for (int a : loop) {
        forward ^= want[a] ^ 1;
        turns.push_back(forward);
    }
    if (forward) return {};
    for (size_t k = 0; k < loop.size(); k++) {
        int a = loop[k], b = loop[(k + 1) % loop.size()];
        if (turns[k]) before(a, b);  // viz: fix
        else before(b, a);  // viz: fix
    }
    vector<int> ready, order;
    for (int i = 1; i <= n; i++)
        if (!wait[i]) ready.push_back(i);
    while (!ready.empty()) {
        int a = ready.back();
        ready.pop_back();
        order.push_back(a);
        for (int b : after[a])
            if (--wait[b] == 0) ready.push_back(b);
    }
    return order;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> s(n), u(n), v(n);
    for (int& x : s) cin >> x;
    for (int i = 0; i < n; i++) cin >> u[i] >> v[i];
    vector<int> order = packOrder(n, s, u, v);
    if (order.empty()) {
        cout << -1 << '\n';
    } else {
        for (int a : order) cout << a << ' ';
        cout << '\n';
    }
    return 0;
}
