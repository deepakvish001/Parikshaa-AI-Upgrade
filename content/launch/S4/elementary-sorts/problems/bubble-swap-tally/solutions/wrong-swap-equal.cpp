#include <bits/stdc++.h>
using namespace std;

// Bug: swaps when a[j] >= a[j + 1], so two equal neighbours are swapped too and every such swap is counted.
// (It runs exactly n - 1 full passes; with an early stop it would never stop on equal neighbours.)
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    int swaps = 0;
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j + 1 < n - i; j++) {
            if (a[j] >= a[j + 1]) {
                swap(a[j], a[j + 1]);
                swaps++;
            }
        }
    }
    cout << swaps << '\n';
    return 0;
}
