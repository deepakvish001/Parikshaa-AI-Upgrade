#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long d;
    cin >> n >> d;
    vector<long long> x(n);
    for (auto &v : x) cin >> v;
    sort(x.begin(), x.end());
    int h = n / 2;
    // i walks the left half x[0..h-1] (the next unpaired small stall),
    // j walks the right half x[n-h..n-1]; each right stall either takes stall i or is skipped
    int i = 0;
    int skipped = 0;
    for (int j = n - h; j < n; j++) {
        if (i < h && x[j] - x[i] >= d) {
            i++;   // viz: pair
        } else {
            skipped++;   // viz: skip
        }
    }
    cout << i << "\n";
    return 0;
}
