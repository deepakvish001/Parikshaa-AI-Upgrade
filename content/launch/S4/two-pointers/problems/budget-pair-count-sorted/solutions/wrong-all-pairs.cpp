#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: checks every pair i < j. With n = 2 * 10^5 that is about
// 2 * 10^10 pair checks, many seconds against a 1 second limit.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long x;
    cin >> n >> x;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    long long count = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (a[i] + a[j] <= x) count++;
    cout << count << "\n";
    return 0;
}
