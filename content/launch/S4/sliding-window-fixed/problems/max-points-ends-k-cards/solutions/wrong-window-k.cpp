#include <bits/stdc++.h>
using namespace std;

// Mistake: slides a window of size k and prints the largest one, as if Meena could take any k
// cards in a row. She can only take from the ends; the window to slide is the n - k cards she leaves.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> p(n);
    for (auto& x : p) cin >> x;
    long long win = 0;
    for (int i = 0; i < k; i++) win += p[i];
    long long best = win;
    for (int i = k; i < n; i++) {
        win += p[i] - p[i - k];
        best = max(best, win);
    }
    cout << best << "\n";
    return 0;
}
