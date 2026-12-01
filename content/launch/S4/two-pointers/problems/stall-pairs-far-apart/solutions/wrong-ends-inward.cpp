#include <bits/stdc++.h>
using namespace std;

// Bug: pairs the smallest with the largest, the second smallest with the second largest, and so
// on, and stops at the first pair that is too close. The middle pairs of this "rainbow" are the
// closest ones; for 1 2 3 4 5 6 with d = 3 it stops at 3-4, 2 pairs instead of 3 (1-4, 2-5, 3-6).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long d;
    cin >> n >> d;
    vector<long long> x(n);
    for (auto &v : x) cin >> v;
    sort(x.begin(), x.end());
    int count = 0;
    for (int l = 0, r = n - 1; l < r; l++, r--) {
        if (x[r] - x[l] >= d) count++;
        else break;
    }
    cout << count << "\n";
    return 0;
}
