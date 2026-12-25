#include <bits/stdc++.h>
using namespace std;
const long long P = 998244353;
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> none(1, 1), one(1, 0);
    for (int i = 0; i < n; i++) {
        int d;
        cin >> d;
        vector<long long> w(d + 1);
        for (auto& v : w) cin >> v;
        vector<long long> a(none.size() + d, 0);
        vector<long long> b(max(one.size() + d, none.size() + 2 * d), 0);
        for (size_t t = 0; t < none.size(); t++)
            for (int r = 0; r <= d; r++) {
                a[t + r] = (a[t + r] + none[t] * w[r]) % P;
                b[t + 2 * r] = (b[t + 2 * r] + none[t] * w[r]) % P;
            }
        for (size_t t = 0; t < one.size(); t++)
            for (int r = 0; r <= d; r++) b[t + r] = (b[t + r] + one[t] * w[r]) % P;
        none.swap(a);
        one.swap(b);
    }
    while (one.size() > 1 && false) one.pop_back();
    for (auto v : one) cout << v << ' ';
    cout << '\n';
}
