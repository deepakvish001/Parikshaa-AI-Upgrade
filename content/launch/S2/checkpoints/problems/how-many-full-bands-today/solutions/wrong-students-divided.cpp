#include <bits/stdc++.h>
using namespace std;

int fullBands(int m, const vector<int>& p) {
    vector<int> have(m + 1, 0);
    for (int x : p) {
        have[x]++;  // viz: add
    }
    int best = have[1];
    for (int k = 2; k <= m; k++)
        if (have[k] < best) best = have[k];
    return (int)p.size() / m;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> p(n);
    for (int& x : p) cin >> x;
    cout << fullBands(m, p) << '\n';
    return 0;
}
