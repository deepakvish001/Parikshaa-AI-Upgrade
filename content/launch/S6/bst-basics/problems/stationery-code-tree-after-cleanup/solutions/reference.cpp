#include <bits/stdc++.h>
using namespace std;

// Return {kept, top code, levels}.
array<int, 3> cleanUp(int n, const vector<int>& val, const vector<int>& left, const vector<int>& right, int lo, int hi) {
    int kept = 0, top = -1, levels = 0;
    vector<pair<int, int>> todo = {{1, 0}};
    while (!todo.empty()) {
        auto [node, above] = todo.back();
        todo.pop_back();
        bool inside = lo <= val[node] && val[node] <= hi;  // viz: visit
        if (inside) {
            kept++;
            if (above == 0) top = val[node];
            above++;
            levels = std::max(levels, above);
        }
        if (left[node]) todo.push_back({left[node], above});
        if (right[node]) todo.push_back({right[node], above});
    }
    return {kept, top, levels};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> val(n + 1, 0), left(n + 1, 0), right(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> val[i] >> left[i] >> right[i];
    int lo, hi;
    cin >> lo >> hi;
    auto [kept, top, levels] = cleanUp(n, val, left, right, lo, hi);
    cout << kept << ' ' << top << ' ' << levels << '\n';
    return 0;
}
