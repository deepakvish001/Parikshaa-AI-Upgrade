#include <bits/stdc++.h>
using namespace std;

// Mistake: replaces the best on "<=" instead of "<". On a tie the later start wins, but the
// statement asks for the earliest first night.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> c(n);
    for (auto& x : c) cin >> x;
    long long total = 0;
    for (int i = 0; i < k; i++) total += c[i];
    long long best = total;
    int start = 1;
    for (int i = k; i < n; i++) {
        total += c[i] - c[i - k];
        if (total <= best) {
            best = total;
            start = i - k + 2;
        }
    }
    cout << best << " " << start << "\n";
    return 0;
}
