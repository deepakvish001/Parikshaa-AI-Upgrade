#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> h(n);
    for (auto& x : h) cin >> x;
    // up[i]: how many strict climbs end at i (h[i - up[i]] < ... < h[i]).
    vector<int> up(n, 0);
    for (int i = 1; i < n; i++)
        if (h[i] > h[i - 1]) up[i] = up[i - 1] + 1;
    // down[i]: how many strict drops start at i (h[i] > ... > h[i + down[i]]).
    vector<int> down(n, 0);
    for (int i = n - 2; i >= 0; i--)
        if (h[i] > h[i + 1]) down[i] = down[i + 1] + 1;
    int best = 0;  // viz: ready
    for (int i = 0; i < n; i++) {
        if (up[i] > 0 && down[i] > 0) {  // i is a peak: a climb before it and a drop after it
            int length = up[i] + down[i] + 1;  // viz: peak
            if (length > best) {
                best = length;  // viz: better
            }
        }
    }
    cout << best << "\n";
    return 0;
}
