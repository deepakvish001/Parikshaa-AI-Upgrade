#include <bits/stdc++.h>
using namespace std;

// Return the fewest changes.
int fewestChanges(const vector<int>& a, int m) {
    int n = a.size();
    vector<int> d(2 * m + 2, 0);
    for (int i = 0; i < n / 2; i++) {
        int x = a[i], y = a[n - 1 - i];
        if (x > y) swap(x, y);
        d[2] += 2;
        d[x + 1] -= 1;
        d[x + y] -= 1;
        d[x + y + 1] += 1;
        d[y + m + 1] += 1;  // viz: pair
    }
    int best = n, cost = 0;
    vector<char> seen(2 * m + 2, 0);
    for (int i = 0; i < n / 2; i++) seen[a[i] + a[n - 1 - i]] = 1;
    for (int t = 2; t <= 2 * m; t++) {
        cost += d[t];
        if (seen[t] && cost < best) best = cost;
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << fewestChanges(a, m) << '\n';
    return 0;
}
