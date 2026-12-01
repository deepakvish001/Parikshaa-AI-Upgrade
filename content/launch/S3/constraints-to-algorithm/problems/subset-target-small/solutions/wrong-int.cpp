#include <bits/stdc++.h>
using namespace std;

// Bug: keeps the subset totals in int. 3 invoices of 10^9 already total 3 * 10^9, past
// 2147483647, so the totals wrap around and a T above 2^31 is never found.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long t;
    cin >> n >> t;
    vector<int> a(n);
    for (auto& x : a) cin >> x;
    vector<int> sums = {0};
    for (int x : a) {
        size_t size = sums.size();
        for (size_t i = 0; i < size; i++) sums.push_back(sums[i] + x);
    }
    bool found = false;
    for (int s : sums)
        if (s == t) found = true;
    cout << (found ? "YES" : "NO") << '\n';
    return 0;
}
