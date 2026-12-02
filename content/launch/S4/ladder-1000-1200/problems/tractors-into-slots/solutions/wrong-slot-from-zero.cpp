#include <bits/stdc++.h>
using namespace std;

// Mistake: sorts correctly but uses the 0-based index i as the slot, so the slots are taken
// as 0 .. n - 1 instead of 1 .. n.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> x(n);
    for (auto &v : x) cin >> v;
    sort(x.begin(), x.end());
    long long total = 0;
    for (int i = 0; i < n; i++) total += llabs(x[i] - i);
    cout << total << "\n";
    return 0;
}
