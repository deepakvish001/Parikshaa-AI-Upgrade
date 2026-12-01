#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n), xs(q);   // stick lengths, and the limit of each customer
    for (auto &v : a) cin >> v;
    for (auto &x : xs) cin >> x;
    vector<long long> ans(q, 0);
    // TODO: fill ans[k], the largest perimeter for customer k, or 0
    string out;
    for (int k = 0; k < q; k++) {
        out += to_string(ans[k]);
        out += '\n';
    }
    cout << out;
    return 0;
}
