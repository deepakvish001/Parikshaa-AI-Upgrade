#include <bits/stdc++.h>
using namespace std;

// Returns {number of squares, side of the last square}.
pair<long long, long long> cutTray(long long a, long long b) {
    long long total = 0;
    while (b != 0) {
        total += a / b;  // viz: cut
        long long rest = a % b;
        a = b;
        b = rest;
    }
    return {total, a};
}

int main() {
    long long a, b;
    cin >> a >> b;
    auto [total, side] = cutTray(a, b);
    cout << total << ' ' << side << '\n';
    return 0;
}
