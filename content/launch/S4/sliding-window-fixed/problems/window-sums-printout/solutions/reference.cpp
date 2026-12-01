#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> d(n);
    for (auto& x : d) cin >> x;
    // The first window is days 1..k (0-based 0..k-1). A total can reach 2 * 10^14, so long long.
    long long total = 0;
    for (int i = 0; i < k; i++) {
        total += d[i];  // viz: build
    }
    string out = to_string(total);  // viz: first
    // Slide: day i comes in, day i - k leaves (0-based). The last window ends at i = n - 1.
    for (int i = k; i < n; i++) {
        total += d[i] - d[i - k];  // viz: slide
        out += ' ';
        out += to_string(total);
    }
    // n - k + 1 totals on 1 line.
    cout << out << "\n";
    return 0;
}
