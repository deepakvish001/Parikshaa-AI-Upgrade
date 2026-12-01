#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n + 1);  // 1-based: a[1..n]
    for (int i = 1; i <= n; i++) cin >> a[i];
    string out;
    int swaps = 0;
    // Pass i puts the smallest of a[i..n] at position i.
    for (int i = 1; i < n; i++) {
        int j = i;
        for (int k = i + 1; k <= n; k++) {
            if (a[k] < a[j]) j = k;  // strictly smaller: on equal values the first minimum stays
        }
        if (j == i) {
            continue;  // viz: skip
        }
        swap(a[i], a[j]);
        swaps++;
        out += to_string(i) + " " + to_string(j) + "\n";  // viz: swap
    }
    out += to_string(swaps) + "\n";
    cout << out;
    return 0;
}
