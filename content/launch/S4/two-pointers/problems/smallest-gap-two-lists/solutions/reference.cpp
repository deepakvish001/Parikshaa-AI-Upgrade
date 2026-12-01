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
    int i = 0, j = 0;
    long long best = llabs(a[0] - b[0]);
    while (i < n && j < m) {
        best = min(best, llabs(a[i] - b[j]));   // viz: compare
        // move the earlier bus: the later one cannot get closer to anything before it
        if (a[i] < b[j]) i++;
        else j++;
    }
    cout << best << "\n";
    return 0;
}
