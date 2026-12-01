#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long K;
    cin >> n >> K;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    // The window is a[left..right]; prod is the product of its cards (1 for an empty window).
    // prod stays below K before each multiply, so it stays below K * 1000 = 10^9.
    int left = 0;
    long long prod = 1;
    long long count = 0;  // up to n(n+1)/2 = 5 * 10^9: 64-bit
    for (int right = 0; right < n; right++) {
        prod *= a[right];
        // Shrink while the product is too big; left <= right stops an empty window (K = 1).
        while (left <= right && prod >= K) {
            prod /= a[left];
            left++;  // viz: shrink
        }
        // Every block that ends at right and starts at left..right has a product below K.
        count += right - left + 1;  // viz: add
    }
    cout << count << "\n";
    return 0;
}
