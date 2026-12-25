#include <bits/stdc++.h>
using namespace std;

int root(vector<int>& up, int x) {
    while (up[x] != x) {
        up[x] = up[up[x]];
        x = up[x];
    }
    return x;
}
// kind[i] for stalls 1..n, lane j joins a[j] and b[j] (j = 0..m-1). Return the number of opened lanes or -1.
int firstLane(int n, int k, int m, const vector<int>& kind, const vector<int>& a, const vector<int>& b) {
    if (k == 1) return 0;
    vector<int> up(n + 1);
    vector<set<int>> sold(n + 1);
    for (int i = 1; i <= n; i++) {
        up[i] = i;
        sold[i].insert(kind[i]);
    }
    set<int> touched;
    for (int j = 0; j < m; j++) {
        touched.insert(kind[a[j]]);
        touched.insert(kind[b[j]]);
        if ((int)touched.size() == k) return j + 1;
        int x = root(up, a[j]), y = root(up, b[j]);
        if (x == y) continue;  // viz: same
        if (sold[x].size() < sold[y].size()) swap(x, y);
        up[y] = x;
        sold[x].insert(sold[y].begin(), sold[y].end());  // viz: join
        sold[y].clear();
        if ((int)sold[x].size() == k) return j + 1;
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, m;
    cin >> n >> k >> m;
    vector<int> kind(n + 1, 0), a(m), b(m);
    for (int i = 1; i <= n; i++) cin >> kind[i];
    for (int j = 0; j < m; j++) cin >> a[j] >> b[j];
    cout << firstLane(n, k, m, kind, a, b) << '\n';
    return 0;
}
