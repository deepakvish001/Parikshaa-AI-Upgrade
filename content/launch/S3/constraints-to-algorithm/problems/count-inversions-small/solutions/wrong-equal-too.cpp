#include <bits/stdc++.h>
using namespace std;

// Bug: counts a[i] >= a[j]. Equal tokens are not out of order, so every pair of
// equal tokens is counted by mistake.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    long long total = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (a[i] >= a[j]) total++;
    cout << total << '\n';
    return 0;
}
