#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        long long L, R;
        cin >> n >> L >> R;
        vector<long long> a(n);
        for (auto& v : a) cin >> v;
        long long ans = 0;   // TODO: count the pairs i < j with L <= a[i] + a[j] <= R
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
