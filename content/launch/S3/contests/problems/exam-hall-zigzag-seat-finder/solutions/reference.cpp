#include <bits/stdc++.h>
using namespace std;

// Returns {row, seat} of the student with token k.
pair<long long, long long> findSeat(long long a, long long b, long long k) {
    long long full = (k - 1) / (a + b);  // viz: pair
    long long rest = (k - 1) % (a + b);
    if (rest < a) return {2 * full + 1, rest + 1};  // viz: seat
    return {2 * full + 2, b - (rest - a)};  // viz: back
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long a, b, k;
        cin >> a >> b >> k;
        auto [row, seat] = findSeat(a, b, k);
        cout << row << ' ' << seat << '\n';
    }
    return 0;
}
