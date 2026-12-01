#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: checks every pair of students. For 2 * 10^5 students that is about
// 2 * 10^10 pairs.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> h(n);
    for (auto &x : h) cin >> x;
    long long count = 0;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (llabs(h[i] - h[j]) == k) count++;
    cout << count << "\n";
    return 0;
}
