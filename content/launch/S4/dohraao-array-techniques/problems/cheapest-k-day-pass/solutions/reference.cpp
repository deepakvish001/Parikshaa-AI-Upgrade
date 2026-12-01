#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> c(n);
    for (auto& x : c) cin >> x;
    // The window of nights 1..k is the first one. A total can reach 2 * 10^14, so long long.
    long long total = 0;
    for (int i = 0; i < k; i++) total += c[i];
    long long best = total;
    int start = 1;  // viz: first
    // Slide right: night i + 1 (index i) comes in, night i - k + 1 (index i - k) goes out.
    for (int i = k; i < n; i++) {
        total += c[i] - c[i - k];
        int s = i - k + 2;  // viz: slide
        if (total < best) {  // strictly smaller: on a tie the earlier start stays
            best = total;
            start = s;  // viz: better
        }
    }
    cout << best << " " << start << "\n";
    return 0;
}
