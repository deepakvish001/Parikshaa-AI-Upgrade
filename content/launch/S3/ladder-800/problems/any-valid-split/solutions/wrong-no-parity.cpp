#include <bits/stdc++.h>
using namespace std;

// Checks only "d > total" for -1. When total + d is odd, (total + d) / 2 rounds down,
// and the program prints a split whose difference is d - 1, not d.
int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n, d;
        cin >> n >> d;
        long long total = n * (n + 1) / 2;
        if (d > total) {
            cout << -1 << "\n";
            continue;
        }
        long long rest = (total + d) / 2;
        vector<long long> left;
        for (long long w = n; w >= 1; w--) {
            if (w <= rest) {
                left.push_back(w);
                rest -= w;
            }
        }
        cout << left.size() << "\n";
        for (size_t i = 0; i < left.size(); i++) cout << (i ? " " : "") << left[i];
        cout << "\n";
    }
    return 0;
}
