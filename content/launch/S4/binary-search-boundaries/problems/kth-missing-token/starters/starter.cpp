#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    string out;
    while (q--) {
        long long k;
        cin >> k;
        long long ans = 0;   // TODO: the k-th positive number that is not in a
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
