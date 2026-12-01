#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: checks every pair i < j. That is n(n - 1) / 2 checks, about 2 * 10^10 for
// 2 * 10^5 students.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long d;
    cin >> n >> d;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    long long cnt = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (a[j] - a[i] >= d) cnt++;
    cout << cnt << "\n";
    return 0;
}
