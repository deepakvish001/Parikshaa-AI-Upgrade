#include <bits/stdc++.h>
using namespace std;

// Return the number of bags left, added over the audits of all stretches.
long long totalLeft(const vector<int>& a) {
    int n = a.size();
    vector<long long> prefix(n + 1, 0);
    for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + ((a[i] + i) % 2 == 0 ? 1 : -1);
    sort(prefix.begin(), prefix.end());
    long long total = 0;
    for (int i = 0; i <= n; i++) {
        total += prefix[i] * (2 * i - n);  // viz: add
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << totalLeft(a) << '\n';
    return 0;
}
