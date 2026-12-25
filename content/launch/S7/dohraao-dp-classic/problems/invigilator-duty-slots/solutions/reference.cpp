#include <bits/stdc++.h>
using namespace std;

long long bestPay(const vector<int>& m, const vector<int>& e) {
    long long freeDay = 0, late = 0;
    for (size_t i = 0; i < m.size(); i++) {
        long long nfree = max({freeDay, late, freeDay + m[i]});
        long long nlate = max(freeDay, late) + e[i];
        freeDay = nfree, late = nlate;  // viz: day
    }
    return max(freeDay, late);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> m(n), e(n);
    for (int& x : m) cin >> x;
    for (int& x : e) cin >> x;
    cout << bestPay(m, e) << '\n';
    return 0;
}
