#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> c(n);
    vector<int> t(n);
    for (auto& x : c) cin >> x;
    for (auto& x : t) cin >> x;
    // Customers in alert minutes are happy whatever Bholu does. Up to 2 * 10^14, so long long.
    long long base = 0;
    for (int i = 0; i < n; i++)
        if (t[i] == 0) base += c[i];
    // c[i] * t[i] is what minute i adds if the chai covers it: its customers only when it is sleepy.
    // win = rescued customers in the window of minutes i - k + 1 .. i (0-based). First window: 0 .. k - 1.
    long long win = 0;
    for (int i = 0; i < k; i++) win += c[i] * t[i];
    long long best = win;  // viz: first
    for (int i = k; i < n; i++) {
        // Slide by 1: minute i comes in, minute i - k goes out.
        win += c[i] * t[i] - c[i - k] * t[i - k];  // viz: slide
        if (win > best) {
            best = win;  // viz: better
        }
    }
    cout << base + best << "\n";
    return 0;
}
