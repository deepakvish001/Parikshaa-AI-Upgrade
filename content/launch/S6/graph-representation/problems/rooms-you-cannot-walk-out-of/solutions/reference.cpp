#include <bits/stdc++.h>
using namespace std;

// corridor i goes from a[i] to b[i]. Return the sorted trap rooms.
vector<int> trapRooms(int n, const vector<int>& a, const vector<int>& b) {
    vector<int> into(n + 1, 0), out(n + 1, 0);
    for (size_t i = 0; i < a.size(); i++) {
        int u = a[i], v = b[i];
        out[u]++;
        into[v]++;  // viz: walk
    }
    vector<int> traps;
    for (int r = 1; r <= n; r++)
        if (into[r] > 0 && out[r] == 0) traps.push_back(r);
    return traps;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(m), b(m);
    for (int i = 0; i < m; i++) cin >> a[i] >> b[i];
    vector<int> traps = trapRooms(n, a, b);
    cout << traps.size() << '\n';
    if (!traps.empty()) {
        for (int x : traps) cout << x << ' ';
        cout << '\n';
    }
    return 0;
}
