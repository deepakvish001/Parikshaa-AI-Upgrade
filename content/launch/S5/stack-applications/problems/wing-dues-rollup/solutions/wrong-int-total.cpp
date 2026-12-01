#include <bits/stdc++.h>
using namespace std;

// Wrong: the totals are int. One person's dues fit, but a whole wing can collect up to
// 4 * 10^10, which passes 2147483647 and wraps around.
int main() {
    int n;
    cin >> n;
    vector<int> par(n + 1, 0);
    vector<vector<int>> kids(n + 1);
    for (int i = 2; i <= n; i++) {
        cin >> par[i];
        kids[par[i]].push_back(i);
    }
    vector<int> tot(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> tot[i];
    vector<int> sv = {1}, sk = {0};
    while (!sv.empty()) {
        int v = sv.back(), k = sk.back();
        if (k < (int)kids[v].size()) {
            sk.back() = k + 1;
            sv.push_back(kids[v][k]);
            sk.push_back(0);
        } else {
            sv.pop_back();
            sk.pop_back();
            cout << v << ' ' << tot[v] << '\n';
            if (v != 1) tot[par[v]] += tot[v];
        }
    }
    return 0;
}
