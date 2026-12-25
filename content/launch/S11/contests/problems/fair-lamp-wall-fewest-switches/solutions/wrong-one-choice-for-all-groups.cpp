#include <bits/stdc++.h>
using namespace std;

struct Groups {
    vector<int> parent, flip, size, ones;
    Groups(int n) : parent(n), flip(n, 0), size(n, 1), ones(n, 0) {
        iota(parent.begin(), parent.end(), 0);
    }
    int root(int x) {
        if (parent[x] == x) return x;
        int top = root(parent[x]);
        flip[x] ^= flip[parent[x]];
        parent[x] = top;
        return top;
    }
};
// Return the smallest number of switches to press, or -1.
int fewestSwitches(int r, int c, const vector<int>& row, const vector<int>& col, const vector<int>& want) {
    Groups g(r + c);
    for (size_t i = 0; i < row.size(); i++) {
        int a = row[i] - 1, b = r + col[i] - 1;
        int x = g.root(a), y = g.root(b);
        int diff = g.flip[a] ^ g.flip[b] ^ want[i];  // viz: note
        if (x == y) {
            if (diff) return -1;
            continue;
        }
        if (g.size[x] < g.size[y]) swap(x, y);
        g.parent[y] = x;
        g.flip[y] = diff;
        g.ones[x] += diff ? g.size[y] - g.ones[y] : g.ones[y];
        g.size[x] += g.size[y];
    }
    int first = 0, second = 0;
    for (int v = 0; v < r + c; v++)
        if (g.parent[v] == v) {
            first += g.ones[v];
            second += g.size[v] - g.ones[v];
        }
    return min(first, second);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, c, k;
    cin >> r >> c >> k;
    vector<int> row(k), col(k), want(k);
    for (int i = 0; i < k; i++) cin >> row[i] >> col[i] >> want[i];
    cout << fewestSwitches(r, c, row, col, want) << '\n';
    return 0;
}
