#include <bits/stdc++.h>
using namespace std;

// Bug: sets hi to the tallest section, as if the lowest section could never pass it. With
// enough bags every section can be lifted above the tallest one, and then the answer is cut off.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long B;
    cin >> n >> B;
    vector<long long> h(n);
    for (auto& x : h) cin >> x;
    long long lo = *min_element(h.begin(), h.end());
    long long hi = *max_element(h.begin(), h.end());
    long long ans = lo;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long need = 0;
        for (long long v : h) {
            if (v < mid) {
                need += mid - v;
                if (need > B) break;
            }
        }
        if (need <= B) {
            ans = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    cout << ans << '\n';
    return 0;
}
