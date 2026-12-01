#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: it checks every pair of days i <= j. For n = 2 * 10^5 that is
// about n^2 / 2 = 2 * 10^10 pairs.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    int best = 0;
    for (int i = 0; i < n; i++)
        for (int j = i; j < n; j++)
            if (a[i] <= a[j] && j - i > best) best = j - i;
    cout << best << "\n";
    return 0;
}
