#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<long long> A(n), B(m);   // the two sorted rolls
    for (auto &x : A) cin >> x;
    for (auto &x : B) cin >> x;
    string out;
    while (q--) {
        int a, b, k;
        cin >> a >> b >> k;
        long long ans = 0;   // TODO: the k-th smallest of A[0..a-1] and B[0..b-1]
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
