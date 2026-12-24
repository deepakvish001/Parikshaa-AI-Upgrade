#include <bits/stdc++.h>
using namespace std;

// corridor i joins a[i] and b[i]. Element r - 1 of the result is the sorted list of room r.
vector<vector<int>> signboards(int n, const vector<int>& a, const vector<int>& b) {
    vector<vector<int>> near(n);
    for (size_t i = 0; i < a.size(); i++) {
        int u = a[i], v = b[i];
        near[u - 1].push_back(v);
        near[v - 1].push_back(u);  // viz: add
    }
    for (auto& rooms : near) sort(rooms.begin(), rooms.end());
    return near;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(m), b(m);
    for (int i = 0; i < m; i++) cin >> a[i] >> b[i];
    for (const auto& rooms : signboards(n, a, b)) {
        cout << rooms.size();
        for (int x : rooms) cout << ' ' << x;
        cout << '\n';
    }
    return 0;
}
