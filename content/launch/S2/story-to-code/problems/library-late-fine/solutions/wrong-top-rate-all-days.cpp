#include <bits/stdc++.h>
using namespace std;

// Wrong: finds the slab of the last late day and charges that rate for every day,
// so 10 late days cost 10 x 5 = 50 instead of 7 x 2 + 3 x 5 = 29.
long long fineOf(long long d, long long p) {
    long long raw;
    if (d <= 7) raw = 2 * d;
    else if (d <= 30) raw = 5 * d;
    else raw = 10 * d;
    return raw <= p ? raw : p;
}

int main() {
    int q;
    cin >> q;
    for (int i = 0; i < q; i++) {
        long long d, p;
        cin >> d >> p;
        if (i > 0) cout << ' ';
        cout << fineOf(d, p);
    }
    cout << '\n';
    return 0;
}
