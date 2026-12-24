#include <bits/stdc++.h>
using namespace std;

// Return {found, looked}: found is 1 or 0, looked is the number of tags read.
pair<int, int> findToken(int n, const vector<int>& val, const vector<int>& left, const vector<int>& right, int x) {
    int node = 1, looked = 0;
    while (node != 0) {
        looked++;  // viz: read
        if (val[node] == x) return {1, looked};
        node = x < val[node] ? left[node] : right[node];
    }
    return {0, looked};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> val(n + 1, 0), left(n + 1, 0), right(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> val[i] >> left[i] >> right[i];
    int x;
    cin >> x;
    auto [found, looked] = findToken(n, val, left, right, x);
    cout << found << ' ' << looked << '\n';
    return 0;
}
