#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries every triple i < j < k. That is n(n-1)(n-2)/6, about 4.5 * 10^9
// triples for 3000 stalls.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long T;
    cin >> n >> T;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    long long ways = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            for (int k = j + 1; k < n; k++)
                if (a[i] + a[j] + a[k] == T) ways++;
    cout << ways << '\n';
    return 0;
}
