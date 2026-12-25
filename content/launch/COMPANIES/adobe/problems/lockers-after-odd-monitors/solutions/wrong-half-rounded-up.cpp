#include <bits/stdc++.h>
using namespace std;

static long long root(long long x) {
    long long r = (long long)sqrtl((long double)x);
    while (r > 0 && r * r > x) r--;
    while ((r + 1) * (r + 1) <= x) r++;
    return r;
}
// Return how many lockers from low to high are open at the end.
long long openLockers(long long low, long long high) {
    long long a = root(high) + root((high + 1) / 2);  // viz: squares
    long long b = root(low - 1) + root((low - 1) / 2);
    return a - b;
}

int main() {
    int q;
    cin >> q;
    while (q--) {
        long long low, high;
        cin >> low >> high;
        cout << openLockers(low, high) << '\n';
    }
    return 0;
}
