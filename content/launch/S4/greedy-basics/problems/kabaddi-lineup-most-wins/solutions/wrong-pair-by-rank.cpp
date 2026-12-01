#include <bits/stdc++.h>
using namespace std;

// Wrong greedy: sorts both teams and plays the k-th weakest raider against the k-th weakest defender.
// 1 very strong defender shifts the whole pairing, and raiders who could have beaten a weaker defender lose.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> r(n), d(n);
    for (auto& x : r) cin >> x;
    for (auto& x : d) cin >> x;
    sort(r.begin(), r.end());
    sort(d.begin(), d.end());
    int wins = 0;
    for (int k = 0; k < n; k++)
        if (r[k] > d[k]) wins++;
    cout << wins << '\n';
    return 0;
}
