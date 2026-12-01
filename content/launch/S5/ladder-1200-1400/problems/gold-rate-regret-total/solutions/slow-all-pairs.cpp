#include <bits/stdc++.h>
using namespace std;

// Correct but slow: checks every pair of days, about n^2 / 2 = 5 * 10^9 pairs when n = 100000.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> p(n);
    for (auto& v : p) cin >> v;
    long long total = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (p[i] > p[j]) total += p[i] - p[j];
    cout << total << "\n";
    return 0;
}
