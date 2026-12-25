#include <bits/stdc++.h>
using namespace std;

// Report j (0-based) is a[j], b[j], d[j]. Return the 1-based numbers of the suspects in order.
vector<int> suspects(int n, const vector<int>& a, const vector<int>& b, const vector<int>& d) {
    int m = a.size();
    vector<vector<int>> near(n + 1);
    for (int e = 0; e < m; e++) {
        near[a[e]].push_back(e);
        if (a[e] != b[e]) near[b[e]].push_back(e);
    }
    vector<long long> height(n + 1, 0), shifts;
    vector<int> depth(n + 1, -1), above(n + 1, -1), pointer(n + 1, 0), order, stack, wrong(n + 1, 0), good(n + 1, 0), bad, found;
    vector<bool> isTree(m, false);
    for (int root = 1; root <= n; root++) {
        if (depth[root] >= 0) continue;
        depth[root] = 0;
        order.push_back(root);
        stack.push_back(root);
        while (!stack.empty()) {
            int u = stack.back();
            if (pointer[u] == (int)near[u].size()) {
                stack.pop_back();
                continue;
            }
            int e = near[u][pointer[u]++];
            int v = a[e] + b[e] - u;
            if (depth[v] < 0) {
                depth[v] = depth[u] + 1;
                height[v] = height[u] + (a[e] == u ? d[e] : -d[e]);
                above[v] = e;
                isTree[e] = true;
                order.push_back(v);
                stack.push_back(v);
            }
        }
    }
    for (int e = 0; e < m; e++) {
        if (isTree[e]) continue;
        int x = a[e], y = b[e];
        long long error = d[e] - (height[y] - height[x]);  // viz: test
        int low = depth[x] >= depth[y] ? x : y;
        int high = x + y - low;
        if (error != 0) {
            bad.push_back(e);
            shifts.push_back(y == low ? error : -error);
            wrong[low]++;
            wrong[high]--;
        } else {
            good[low]++;
            good[high]--;
        }
    }
    if (bad.empty()) {
        for (int e = 1; e <= m; e++) found.push_back(e);
        return found;
    }
    if (bad.size() == 1) found.push_back(bad[0] + 1);
    bool same = true;
    for (long long s : shifts) same = same && s == shifts[0];
    for (int i = (int)order.size() - 1; i >= 0; i--) {
        int v = order[i], e = above[v];
        if (e < 0) continue;
        int parent = a[e] + b[e] - v;
        wrong[parent] += wrong[v];
        good[parent] += good[v];
        if (wrong[v] == (int)bad.size() && good[v] == 0 && same) found.push_back(e + 1);  // viz: cover
    }
    sort(found.begin(), found.end());
    return found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(m), b(m), d(m);
    for (int i = 0; i < m; i++) cin >> a[i] >> b[i] >> d[i];
    vector<int> found = suspects(n, a, b, d);
    cout << found.size() << '\n';
    for (size_t i = 0; i < found.size(); i++) cout << (i ? " " : "") << found[i];
    if (!found.empty()) cout << '\n';
    return 0;
}
