#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long P;
    cin >> n >> P;
    vector<long long> t(n);
    for (auto& x : t) cin >> x;
    long long ans = 0;
    // TODO: the smallest whole minute T by which at least P batches are ready
    cout << ans << '\n';
    return 0;
}
