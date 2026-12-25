#include <bits/stdc++.h>
using namespace std;

long long openBefore(long long x, long long b, long long v) {
    return x / b * v + min(x % b, v);
}

long long luckyMinute(long long a, long long u, long long b, long long v, long long k) {
    long long stays = b / __gcd(a, b), total = 0;
    for (long long i = 0; i < stays; i++) total += openBefore(i * a + u, b, v) - openBefore(i * a, b, v);
    long long full = (k - 1) / total, left = (k - 1) % total;
    for (long long i = 0; i < stays; i++) {
        long long first = openBefore(i * a, b, v);
        long long here = openBefore(i * a + u, b, v) - first;  // viz: stay
        if (left < here) {
            long long index = first + left;
            int round = stays * a;
            return full * round + index / v * b + index % v;  // viz: found
        }
        left -= here;
    }
    return -1;
}

int main() {
    long long a, u, b, v, k;
    cin >> a >> u >> b >> v >> k;
    cout << luckyMinute(a, u, b, v, k) << '\n';
    return 0;
}
