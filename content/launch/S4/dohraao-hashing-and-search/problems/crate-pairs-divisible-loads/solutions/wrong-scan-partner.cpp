#include <bits/stdc++.h>
using namespace std;

// Correct but slow: every unpaired crate scans all later crates for a free partner.
// When few crates fit together, that is about n * n / 2 = 2 * 10^10 checks.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> w(n);
    for (auto& x : w) cin >> x;
    vector<char> used(n, 0);
    long long pairs = 0;
    for (int i = 0; i < n; i++) {
        if (used[i]) continue;
        for (int j = i + 1; j < n; j++)
            if (!used[j] && (w[i] + w[j]) % k == 0) {
                used[i] = used[j] = 1;
                pairs++;
                break;
            }
    }
    cout << pairs << "\n";
    return 0;
}
