#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    string out;
    for (int k = 0; k < q; k++) {
        long long p;
        cin >> p;
        // Mistake: takes the first stop at or right of p and never looks at the stop just left of p.
        auto it = lower_bound(a.begin(), a.end(), p);
        if (it == a.end()) --it;
        out += to_string(*it);
        out += '\n';
    }
    cout << out;
    return 0;
}
