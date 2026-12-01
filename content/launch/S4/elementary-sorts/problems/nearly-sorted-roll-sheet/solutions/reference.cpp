#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (auto& x : a) cin >> x;
    // Insertion sort. Every roll is at most k places from its sorted place, so each one
    // shifts past at most k larger rolls: at most n * k shifts in total.
    for (int i = 1; i < n; i++) {
        int key = a[i];
        int j = i - 1;
        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;  // viz: place
    }
    string out;
    out.reserve(8 * n);
    for (int i = 0; i < n; i++) {
        out += to_string(a[i]);
        out += (i + 1 < n ? ' ' : '\n');
    }
    cout << out;
    return 0;
}
