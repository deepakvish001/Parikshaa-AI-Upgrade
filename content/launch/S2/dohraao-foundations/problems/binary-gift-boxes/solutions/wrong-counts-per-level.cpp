#include <bits/stdc++.h>
using namespace std;

// Wrong: adds the number of sizes of every level (1 or 2) without checking whether a size
// was already counted on the level above. For n = 3 the levels are {3}, {1, 2}, {1},
// so size 1 is counted twice and the answer is 4 instead of 3.
long long countLevels(long long lo, long long hi) {
    long long here = (lo == hi) ? 1 : 2;
    if (hi == 1) return here;
    long long small = (lo > 1) ? lo : hi;
    return here + countLevels(small / 2, (hi + 1) / 2);
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << countLevels(n, n) << '\n';
    }
    return 0;
}
