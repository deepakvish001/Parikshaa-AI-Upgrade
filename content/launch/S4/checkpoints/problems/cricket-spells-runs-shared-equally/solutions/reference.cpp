#include <bits/stdc++.h>
using namespace std;

long long evenSpells(int n, int k, int L, const vector<int>& r) {
    vector<int> pre(n + 1, 0);
    for (int i = 0; i < n; i++) pre[i + 1] = (pre[i] + r[i]) % k;
    vector<int> seen(k, 0);
    long long good = 0;
    for (int j = L; j <= n; j++) {
        seen[pre[j - L]]++;
        good += seen[pre[j]];  // viz: end
    }
    return good;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, L;
    cin >> n >> k >> L;
    vector<int> r(n);
    for (int& x : r) cin >> x;
    cout << evenSpells(n, k, L, r) << '\n';
    return 0;
}
