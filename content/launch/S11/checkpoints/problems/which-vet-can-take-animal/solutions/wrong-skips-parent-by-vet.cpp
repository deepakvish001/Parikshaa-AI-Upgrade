#include <bits/stdc++.h>
using namespace std;

vector<string> vetChoices(int n, const vector<int>& u, const vector<int>& v) {
    int m = u.size();
    vector<int> head(n + 1, -1), nxt(2 * m), to(2 * m);
    vector<int> tin(n + 1, 0), low(n + 1, 0), verts(n + 1, 1), edges(n + 1, 0), came(n + 1, -1), rootOf(n + 1, 0);
    for (int i = 0; i < m; i++) {
        int ends[2] = {u[i], v[i]};
        for (int k = 0; k < 2; k++) {
            int e = 2 * i + k;
            to[e] = ends[1 - k];
            nxt[e] = head[ends[k]];
            head[ends[k]] = e;
            edges[ends[k]]++;
        }
    }
    int clock = 0;
    vector<int> stack;
    for (int root = 1; root <= n; root++) {
        if (tin[root]) continue;
        tin[root] = low[root] = ++clock;
        rootOf[root] = root;
        stack.push_back(root);
        while (!stack.empty()) {
            int x = stack.back();
            int e = head[x];
            if (e >= 0) {
                head[x] = nxt[e];
                int y = to[e];
                if (came[x] >= 0 && y == to[came[x] ^ 1]) continue;
                if (tin[y]) {
                    low[x] = min(low[x], tin[y]);
                } else {
                    tin[y] = low[y] = ++clock;
                    came[y] = e;
                    rootOf[y] = root;
                    stack.push_back(y);
                }
                continue;
            }
            stack.pop_back();
            if (!stack.empty()) {
                int p = stack.back();
                low[p] = min(low[p], low[x]);
                verts[p] += verts[x];
                edges[p] += edges[x];
            }
        }
    }
    vector<string> ans(m);
    for (int i = 0; i < m; i++) {
        int a = u[i], b = v[i];
        int first = 1, second = 1;
        int root = rootOf[a];
        int totalV = verts[root], totalE = edges[root] / 2;
        int child = 0;
        if (came[b] >= 0 && came[b] / 2 == i) child = b;
        else if (came[a] >= 0 && came[a] / 2 == i) child = a;
        if (child && totalE >= totalV) {
            int parent = a + b - child;
            if (low[child] > tin[parent]) {
                int insideV = verts[child];
                int insideE = (edges[child] - 1) / 2;
                int giveParent = insideE < insideV ? 0 : 1;
                int giveChild = totalE - insideE - 1 < totalV - insideV ? 0 : 1;
                first = child == a ? giveChild : giveParent;
                second = child == a ? giveParent : giveChild;
            }
        }
        ans[i] = to_string(first) + to_string(second);  // viz: animal
    }
    return ans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> u(m), v(m);
    for (int i = 0; i < m; i++) cin >> u[i] >> v[i];
    for (const string& s : vetChoices(n, u, v)) cout << s << '\n';
    return 0;
}
