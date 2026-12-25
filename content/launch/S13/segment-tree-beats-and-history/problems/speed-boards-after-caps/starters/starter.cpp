#include <bits/stdc++.h>
using namespace std;

// Each step is {1, l, r, x}, {2, l, r, v} or {3, l, r}. Return the answers in order.
vector<int> speedBoards(int n, const vector<long long>& limit, const vector<vector<long long>>& steps) {
    // TODO: your code here
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, g, q;
    cin >> k >> g >> q;
    int n = k * g;
    vector<long long> limit(n);
    for (int i = 0; i < n; i++) {
        if (i % g == 0) cin >> limit[i];
        else limit[i] = limit[i - 1];
    }
    vector<vector<long long>> steps(q);
    for (auto& e : steps) {
        int kind;
        cin >> kind;
        e.assign(kind == 3 ? 3 : 4, kind);
        for (size_t i = 1; i < e.size(); i++) cin >> e[i];
    }
    for (int a : speedBoards(n, limit, steps)) cout << a << '\n';
    return 0;
}
