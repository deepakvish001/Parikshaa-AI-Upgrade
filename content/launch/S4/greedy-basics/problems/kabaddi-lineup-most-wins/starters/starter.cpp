#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> r(n), d(n);
    for (auto& x : r) cin >> x;   // our raiders
    for (auto& x : d) cin >> x;   // their defenders
    int wins = 0;
    // TODO: the most matches our raiders can win
    cout << wins << '\n';
    return 0;
}
