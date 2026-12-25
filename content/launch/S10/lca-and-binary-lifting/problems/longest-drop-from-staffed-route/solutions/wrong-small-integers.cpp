#include <bits/stdc++.h>
using namespace std;

// parent[i], length[i] belong to the line above pole i (i = 2..n). Return one number per plan.
vector<long long> longestReach(int n, const vector<int>& parent, const vector<int>& length, const vector<int>& a, const vector<int>& b) {
    vector<long long> first(n + 1, 0), second(n + 1, 0), third(n + 1, 0);
    vector<int> firstChild(n + 1, 0), secondChild(n + 1, 0);
    for (int v = n; v >= 2; v--) {
        int p = parent[v];
        long long reach = first[v] + length[v];
        if (reach > first[p]) {  // viz: branch
            third[p] = second[p]; second[p] = first[p]; secondChild[p] = firstChild[p];
            first[p] = reach; firstChild[p] = v;
        } else if (reach > second[p]) {
            third[p] = second[p]; second[p] = reach; secondChild[p] = v;
        } else if (reach > third[p]) {
            third[p] = reach;
        }
    }
    const int LOG = 15;
    vector<int> depth(n + 1, 0);
    vector<long long> above(n + 1, 0);
    vector<vector<int>> jump(LOG, vector<int>(n + 1, 1));
    vector<vector<long long>> most(LOG, vector<long long>(n + 1, 0));
    for (int v = 2; v <= n; v++) {
        int p = parent[v];
        depth[v] = depth[p] + 1;
        jump[0][v] = p;
        most[0][v] = firstChild[p] == v ? second[p] : first[p];
        above[v] = length[v] + max(above[p], most[0][v]);
    }
    for (int k = 1; k < LOG; k++) {
        for (int v = 1; v <= n; v++) {
            int mid = jump[k - 1][v];
            jump[k][v] = jump[k - 1][mid];
            most[k][v] = max(most[k - 1][v], most[k - 1][mid]);
        }
    }
    auto climb = [&](int x, int steps, long long& best) {
        for (int k = 0; k < LOG; k++) {
            if (steps >> k & 1) {
                best = max(best, most[k][x]);
                x = jump[k][x];
            }
        }
        return x;
    };
    vector<long long> answer;
    for (size_t i = 0; i < a.size(); i++) {
        int x = a[i], y = b[i];
        long long unused = 0;
        if (depth[x] < depth[y]) swap(x, y);
        int u = climb(x, depth[x] - depth[y], unused), w = y;
        if (u != w) {
            for (int k = LOG - 1; k >= 0; k--) {
                if (jump[k][u] != jump[k][w]) {
                    u = jump[k][u];
                    w = jump[k][w];
                }
            }
            u = jump[0][u];
        }
        int top = u;
        long long best = above[top];
        int used[2] = {-1, -1};
        int ends[2] = {x, y};
        for (int side = 0; side < 2; side++) {
            int end = ends[side];
            if (end == top) continue;
            best = max(best, first[end]);
            used[side] = climb(end, depth[end] - depth[top] - 1, best);
        }
        if (firstChild[top] != used[0] && firstChild[top] != used[1]) best = max(best, first[top]);
        else if (secondChild[top] != used[0] && secondChild[top] != used[1]) best = max(best, second[top]);
        else best = max(best, third[top]);
        answer.push_back((int)best);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0), length(n + 1, 0), a(q), b(q);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 2; i <= n; i++) cin >> length[i];
    for (int i = 0; i < q; i++) cin >> a[i] >> b[i];
    for (long long value : longestReach(n, parent, length, a, b)) cout << value << '\n';
    return 0;
}
