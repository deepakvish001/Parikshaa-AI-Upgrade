#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long S;
    cin >> n >> S;
    vector<long long> r(n);
    for (auto& x : r) cin >> x;
    // The window is r[left..right] and total is its sum (up to 10^14: long long).
    int left = 0;
    long long total = 0;
    long long count = 0;  // up to n(n+1)/2 = 5 * 10^9: long long
    for (int right = 0; right < n; right++) {
        total += r[right];
        // Too much rain: drop days from the left. An empty window totals 0 <= S.
        while (total > S) {
            total -= r[left];
            left++;  // viz: shrink
        }
        // Every block that ends at right and starts at left..right totals at most S.
        count += right - left + 1;  // viz: add
    }
    cout << count << "\n";
    return 0;
}
