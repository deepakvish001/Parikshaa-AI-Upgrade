#include <bits/stdc++.h>
using namespace std;

// Bug: correct but slow. It checks every pair i < j: n * (n - 1) / 2 checks, about
// 2 * 10^10 for 1 class of 2 * 10^5 students.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        long long k;
        cin >> n >> k;
        vector<long long> a(n);
        for (auto &x : a) cin >> x;
        long long count = 0;
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++)
                if (a[i] + a[j] >= k) count++;
        out += to_string(count) + "\n";
    }
    cout << out;
    return 0;
}
