#include <bits/stdc++.h>
using namespace std;

const long long P = 1000000007;

long long inverse[40];

long long larger(long long room, long long last, long long ways, long long left);

// The chosen factors end with `last`, taken `run` times, and have `ways` placements;
// `left` slots are empty. Add the placements of all longer lists whose new factors
// are at least `last` and have a product of at most `room`.
long long extend(long long room, long long last, int run, long long ways, long long left) {
    if (ways == 0 || last > room) return 0;
    long long fresh = ways * left % P, again = fresh * inverse[run + 1] % P;
    long long total = again + fresh * (room - last) % P;
    if (last * last <= room) total += extend(room / last, last, run + 1, again, left - 1);
    return (total + larger(room, last, fresh, left - 1)) % P;
}

// The next factor c is larger than `last`, it has been placed already (`ways`),
// and at least one more factor follows it.
long long larger(long long room, long long last, long long ways, long long left) {
    if (ways == 0) return 0;
    long long total = 0, c = last + 1, gap = 0, twins = 0;
    for (; c <= room / c; c++) {
        total += larger(room / c, c, ways * left % P, left - 1);
        long long next = ways * left % P * inverse[2] % P;
        total += next + extend(room / c, c, 2, next, left - 1) % P;
        for (long long d = c + 1; d <= room / c; d++) total = (total + ways * left) % P;
    }
    // exactly one more factor fits: c again, or anything from c + 1 to room / c
    for (; c * c <= room; c++) gap += room / c - c, twins++;
    return (total + ways * left % P * ((gap + twins * inverse[2]) % P)) % P;
}

// the number of rows of K strengths with product at most r
long long rowsUpTo(long long K, long long r) {
    return (1 + K * (r - 1) + larger(r, 1, K, K - 1)) % P;
}

// the largest r with r^t <= n
long long rootOf(long long n, int t) {
    long long low = 1, high = n;
    while (low < high) {
        long long mid = (low + high + 1) / 2, value = 1;
        for (int i = 0; i < t && value <= n; i++) value *= mid;
        if (value <= n) low = mid;
        else high = mid - 1;
    }
    return low;
}

// Return the number of different wheels, modulo P.
long long countWheels(long long k, long long n) {
    inverse[1] = 1;
    for (int i = 2; i < 40; i++) inverse[i] = (P - P / i) * inverse[P % i] % P;
    long long total = 0, clear = k;  // clear: the turns that allow only clear glass
    for (int t = 1; (1LL << t) <= n; t++) {
        long long r = rootOf(n, t);  // viz: repeat
        if (k % t) continue;
        int phi = 0;
        for (int i = 1; i <= t; i++) phi += __gcd(i, t) == 1;
        total = (total + phi * rowsUpTo(k / t, r)) % P;
        clear -= phi;
    }
    long long inv = 1, b = k % P;
    for (long long e = P - 2; e > 0; e >>= 1) {
        if (e & 1) inv = inv * b % P;
        b = b * b % P;
    }
    return (total + clear) % P * inv % P;
}

int main() {
    long long k, n;
    cin >> k >> n;
    cout << countWheels(k, n) << '\n';
    return 0;
}
