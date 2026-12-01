#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries every 4 packets i < j < k < l. That is n(n-1)(n-2)(n-3)/24
// checks, about 4 * 10^10 for n = 1000.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long t;
    cin >> n >> t;
    vector<long long> w(n);
    for (auto &v : w) cin >> v;
    long long total = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            for (int k = j + 1; k < n; k++)
                for (int l = k + 1; l < n; l++)
                    if (w[i] + w[j] + w[k] + w[l] == t) total++;
    cout << total << "\n";
    return 0;
}
