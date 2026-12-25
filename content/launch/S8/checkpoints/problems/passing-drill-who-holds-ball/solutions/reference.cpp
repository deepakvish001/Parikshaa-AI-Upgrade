#include <bits/stdc++.h>
using namespace std;

// to[i] for i = 1..n (to[0] is unused). Return {holder, different holders}.
pair<int, int> afterPasses(const vector<int>& to, int s, long long k) {
    vector<int> first(to.size(), -1), order;
    int at = s;
    while (first[at] < 0) {
        first[at] = order.size();
        order.push_back(at);  // viz: pass
        at = to[at];
    }
    long long m = order.size();
    if (k < m) return {order[k], (int)k + 1};
    long long start = first[at];
    return {order[start + (k - start) % (m - start)], (int)m};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, s;
    long long k;
    cin >> n >> s >> k;
    vector<int> to(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> to[i];
    auto answer = afterPasses(to, s, k);
    cout << answer.first << ' ' << answer.second << '\n';
    return 0;
}
