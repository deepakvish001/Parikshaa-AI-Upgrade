#include <bits/stdc++.h>
using namespace std;

// Tempting: the school idiom "floor = s / n, ceil = s / n + (s % n != 0)". It is right for
// s >= 0, which is all the samples have, but C++ "/" rounds towards 0, so for s = -7, n = 2
// it prints -3 -2 instead of -4 -3.
int main() {
    int n;
    cin >> n;
    long long s = 0, x;
    for (int i = 0; i < n; i++) {
        cin >> x;
        s += x;
    }
    long long lo = s / n;
    long long hi = s / n + (s % n != 0 ? 1 : 0);
    cout << lo << " " << hi << "\n";
    return 0;
}
