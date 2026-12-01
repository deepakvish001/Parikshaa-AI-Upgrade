#include <bits/stdc++.h>
using namespace std;

// Mistake: starts best at n ("the whole list is the longest it can be") and prints it as it is.
// When no stretch reaches the target, best is never lowered, so it prints n instead of 0.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long S;
    cin >> n >> S;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    int best = n, l = 0;
    long long total = 0;
    for (int r = 0; r < n; r++) {
        total += a[r];
        while (total >= S) {
            best = min(best, r - l + 1);
            total -= a[l];
            l++;
        }
    }
    cout << best << "\n";
    return 0;
}
