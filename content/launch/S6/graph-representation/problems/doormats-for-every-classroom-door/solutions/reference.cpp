#include <bits/stdc++.h>
using namespace std;

// corridor i joins a[i] and b[i]. Return the mats of rooms 1..n.
vector<int> matCount(int n, const vector<int>& a, const vector<int>& b) {
    vector<int> count_of(n + 1, 0);
    for (size_t i = 0; i < a.size(); i++) {
        int u = a[i], v = b[i];
        count_of[u]++;
        count_of[v]++;  // viz: add
    }
    return vector<int>(count_of.begin() + 1, count_of.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(m), b(m);
    for (int i = 0; i < m; i++) cin >> a[i] >> b[i];
    for (int x : matCount(n, a, b)) cout << x << ' ';
    cout << '\n';
    return 0;
}
