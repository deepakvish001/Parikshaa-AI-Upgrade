#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries every pair i < j. For 2 * 10^5 codes that is 2 * 10^10 checks.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, x;
    cin >> n >> x;
    vector<int> a(n);
    for (auto &v : a) cin >> v;
    long long pairs = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if ((a[i] ^ a[j]) == x) pairs++;
    cout << pairs << "\n";
    return 0;
}
