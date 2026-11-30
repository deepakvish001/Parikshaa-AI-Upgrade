#include <bits/stdc++.h>
using namespace std;

// Return the perimeter of a rectangle with sides l and w.
long long perimeter(long long l, long long w) {
    return 2 * (l + w);
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long l, w;
        cin >> l >> w;
        cout << perimeter(l, w) << '\n';
    }
    return 0;
}
