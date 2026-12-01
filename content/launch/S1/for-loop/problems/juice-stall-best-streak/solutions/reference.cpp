#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                         // viz: read
    long long cur = 0;                                // best sum of a block that ends today
    long long best = -1000000001;                     // lower than any one day's result
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;                                     // viz: take
        if (cur > 0) {
            cur = cur + x;                            // viz: extend
        } else {
            cur = x;                                  // viz: fresh
        }
        if (cur > best) {
            best = cur;                               // viz: best
        }
    }
    cout << best << "\n";                             // viz: print
    return 0;
}
