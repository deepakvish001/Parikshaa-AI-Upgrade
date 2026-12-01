#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> s(n);
    for (auto &v : s) cin >> v;
    long long ans = 0;
    // TODO: the largest possible sweetness of the least sweet of the k + 1 parts
    cout << ans << '\n';
    return 0;
}
