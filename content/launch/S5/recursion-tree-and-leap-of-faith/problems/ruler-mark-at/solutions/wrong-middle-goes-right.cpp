#include <bits/stdc++.h>
using namespace std;

// Wrong: tests p >= middle before p == middle, so the middle itself is sent to the right
// half as position 0. It never returns k there; it falls to the k == 1 base and returns 1.
int markAt(int k, long long p) {
    if (k == 1) return 1;
    long long middle = 1LL << (k - 1);
    if (p >= middle) return markAt(k - 1, p - middle);
    if (p == middle) return k;
    return markAt(k - 1, p);
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int k;
        long long p;
        cin >> k >> p;
        cout << markAt(k, p) << '\n';
    }
    return 0;
}
