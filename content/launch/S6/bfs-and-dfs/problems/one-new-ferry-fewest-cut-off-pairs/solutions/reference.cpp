#include <bits/stdc++.h>
using namespace std;

// Return the fewest cut off pairs after adding at most one ferry.
long long cutOffPairs(int n, const vector<int>& u, const vector<int>& v) {
    vector<vector<int>> ferry(n + 1);
    for (size_t i = 0; i < u.size(); i++) {
        ferry[u[i]].push_back(v[i]);
        ferry[v[i]].push_back(u[i]);
    }
    vector<int> seen(n + 1, 0);
    vector<long long> sizes;
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        seen[start] = 1;
        vector<int> todo{start};
        long long members = 0;
        while (!todo.empty()) {
            int x = todo.back();  // viz: visit
            todo.pop_back();
            members++;
            for (int y : ferry[x])
                if (!seen[y]) {
                    seen[y] = 1;
                    todo.push_back(y);
                }
        }
        sizes.push_back(members);
    }
    sort(sizes.rbegin(), sizes.rend());
    if (sizes.size() > 1) {
        sizes[0] += sizes[1];
        sizes[1] = 0;
    }
    long long answer = (long long)n * (n - 1) / 2;
    for (long long z : sizes) answer -= z * (z - 1) / 2;
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> u(m), v(m);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i];
    cout << cutOffPairs(n, u, v) << '\n';
    return 0;
}
