#include <bits/stdc++.h>
using namespace std;

// d[i] is the distance of call i. Return {fills, passed, left}.
vector<long long> tankLog(long long f, const vector<long long>& d) {
    long long left = f, fills = 0, passed = 0;
    for (size_t i = 0; i < d.size(); i++) {
        long long need = 2 * d[i];
        if (need > f) {
            passed++;  // viz: skip
        } else {
            if (need >= left) {
                left = f;
                fills++;
            }
            left -= need;  // viz: go
        }
    }
    return {fills, passed, left};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long f;
    cin >> n >> f;
    vector<long long> d(n);
    for (auto& x : d) cin >> x;
    vector<long long> r = tankLog(f, d);
    cout << r[0] << ' ' << r[1] << ' ' << r[2] << '\n';
    return 0;
}
