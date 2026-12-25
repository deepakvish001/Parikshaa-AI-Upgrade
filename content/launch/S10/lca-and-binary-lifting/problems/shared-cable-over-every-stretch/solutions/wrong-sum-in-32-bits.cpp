#include <bits/stdc++.h>
using namespace std;

// parent[i], length[i] describe the line above pole i (i = 2..n). Return the sum.
long long commonCableSum(int n, const vector<int>& parent, const vector<int>& length, const vector<int>& route) {
    vector<int> depth(n + 1, 0);
    vector<long long> far(n + 1, 0);
    vector<vector<int>> up(17, vector<int>(n + 1, 1));
    for (int i = 2; i <= n; i++) {
        depth[i] = depth[parent[i]] + 1;
        far[i] = far[parent[i]] + length[i];
        up[0][i] = parent[i];
    }
    for (int k = 1; k < 17; k++)
        for (int i = 1; i <= n; i++) up[k][i] = up[k - 1][up[k - 1][i]];
    auto meet = [&](int a, int b) {
        if (depth[a] < depth[b]) swap(a, b);
        for (int k = 0; k < 17; k++)
            if ((depth[a] - depth[b]) >> k & 1) a = up[k][a];
        if (a == b) return a;
        for (int k = 16; k >= 0; k--)
            if (up[k][a] != up[k][b]) { a = up[k][a]; b = up[k][b]; }
        return up[0][a];
    };
    int total = 0;
    long long running = 0;
    for (int x : route) total += far[x];
    vector<pair<long long, long long>> stack;
    for (size_t j = 1; j < route.size(); j++) {
        long long value = far[meet(route[j - 1], route[j])], width = 1;
        while (!stack.empty() && stack.back().first >= value) {
            running -= stack.back().first * stack.back().second;
            width += stack.back().second;
            stack.pop_back();
        }
        stack.push_back({value, width});
        running += value * width;
        total += running;  // viz: add
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> parent(n + 1, 0), length(n + 1, 0), route(m);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 2; i <= n; i++) cin >> length[i];
    for (int& x : route) cin >> x;
    cout << commonCableSum(n, parent, length, route) << '\n';
    return 0;
}
