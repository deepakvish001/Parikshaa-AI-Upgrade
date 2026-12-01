#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries every 3 questions i < j < k. That is n(n-1)(n-2)/6 checks,
// about 10^10 for n = 4000.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long x;
    cin >> n >> x;
    vector<long long> t(n);
    for (auto &v : t) cin >> v;
    long long count = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            for (int k = j + 1; k < n; k++)
                if (t[i] + t[j] + t[k] < x) count++;
    cout << count << "\n";
    return 0;
}
