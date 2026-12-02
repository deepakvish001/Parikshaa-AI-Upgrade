#include <bits/stdc++.h>
using namespace std;

// Mistake: counts the differences with prefix counts, then tries the group starts
// j = 0 .. n - k - 1 only. The last group, children n - k + 1 .. n, is never tried, and with
// k = n no group is tried at all (it prints k). On APJP with k = 3 it prints 2 instead of 1.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    const string pat = "AJP";
    int best = k;
    for (int o = 0; o < 3; o++) {
        vector<int> pre(n + 1, 0);
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + (s[i] != pat[(i + o) % 3]);
        for (int j = 0; j < n - k; j++) best = min(best, pre[j + k] - pre[j]);
    }
    cout << best << "\n";
    return 0;
}
