#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string name;
    cin >> name;
    vector<long long> have(26);   // have[c]: pieces of letter 'a' + c
    for (auto &x : have) cin >> x;
    long long w;                  // blank pieces
    cin >> w;
    long long ans = 0;
    // TODO: the most boards that each show the whole name
    cout << ans << '\n';
    return 0;
}
