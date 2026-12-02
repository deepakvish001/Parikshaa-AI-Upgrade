#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> a(n), b(m);
    for (auto &x : a) cin >> x;
    for (auto &x : b) cin >> x;
    long long diff = accumulate(a.begin(), a.end(), 0LL) - accumulate(b.begin(), b.end(), 0LL);
    string ans = "-1";
    if (diff % 2 == 0) {
        long long d = diff / 2;   // swapping a[i] and b[j] works exactly when a[i] - b[j] = d
        unordered_map<long long, int> first;   // balance in B -> its first position (1-based)
        first.reserve(2 * m + 1);
        for (int j = 0; j < m; j++) {
            if (!first.count(b[j])) {
                first[b[j]] = j + 1;   // viz: index
            }
        }
        for (int i = 0; i < n; i++) {
            long long need = a[i] - d;   // viz: check
            auto it = first.find(need);
            if (it != first.end()) {
                ans = to_string(i + 1) + " " + to_string(it->second);   // viz: found
                break;
            }
        }
    }
    cout << ans << '\n';
    return 0;
}
