#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    string t;
    cin >> t;
    vector<string> teamA(n), teamB(m);
    for (auto& a : teamA) cin >> a;
    for (auto& b : teamB) cin >> b;
    long long ans = 0;
    // TODO: count the pairs (a from team A, b from team B) whose tiles together are exactly the tiles of t
    cout << ans << "\n";
    return 0;
}
