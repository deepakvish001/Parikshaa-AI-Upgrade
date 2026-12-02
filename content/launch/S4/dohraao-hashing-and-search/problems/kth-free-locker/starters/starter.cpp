#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> t(n);   // the taken locker numbers, as written
    for (auto &x : t) cin >> x;
    // TODO: prepare what you need from t here
    string out;
    while (q--) {
        long long k;
        cin >> k;
        long long ans = 0;   // TODO: the k-th smallest free locker number
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
