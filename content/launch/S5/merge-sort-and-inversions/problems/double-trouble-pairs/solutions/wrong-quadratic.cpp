#include <bits/stdc++.h>
using namespace std;

// Checks every pair i < j: correct, but about n^2 / 2 = 5 * 10^9 checks for n = 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    long long cnt = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (a[i] > 2 * a[j]) cnt++;
    cout << cnt << "\n";
    return 0;
}
