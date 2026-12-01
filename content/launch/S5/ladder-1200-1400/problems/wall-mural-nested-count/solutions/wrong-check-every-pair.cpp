#include <bits/stdc++.h>
using namespace std;

// Correct but slow: checks every pair of murals, about n * n / 2 = 1.25 * 10^9 checks for n = 5 * 10^4.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> l(n), r(n);
    for (int i = 0; i < n; i++) cin >> l[i] >> r[i];
    vector<int> cnt(n, 0);
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++) {
            if (l[i] <= l[j] && r[j] <= r[i]) cnt[i]++;
            if (l[j] <= l[i] && r[i] <= r[j]) cnt[j]++;
        }
    string out;
    for (int x : cnt) {
        out += to_string(x);
        out += '\n';
    }
    cout << out;
    return 0;
}
