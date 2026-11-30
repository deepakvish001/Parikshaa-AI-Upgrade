#include <bits/stdc++.h>
using namespace std;

// Products reach 10^18 in size, so values and products are long long.
// hi1 >= hi2 are the two largest values so far, lo1 <= lo2 the two smallest.
long long bestProduct(const vector<long long>& a) {
    long long hi1 = max(a[0], a[1]), hi2 = min(a[0], a[1]);
    long long lo1 = hi2, lo2 = hi1;                            // viz: init
    for (size_t k = 2; k < a.size(); k++) {
        long long x = a[k];
        if (x > hi1) {
            hi2 = hi1; hi1 = x;                                // viz: top
        } else if (x > hi2) {
            hi2 = x;                                           // viz: top2
        }
        if (x < lo1) {
            lo2 = lo1; lo1 = x;                                // viz: low
        } else if (x < lo2) {
            lo2 = x;                                           // viz: low2
        }
    }
    return max(hi1 * hi2, lo1 * lo2);                          // viz: answer
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    cout << bestProduct(a) << '\n';
    return 0;
}
