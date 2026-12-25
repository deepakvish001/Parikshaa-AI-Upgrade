#include <bits/stdc++.h>
using namespace std;

// Return {p, q}: the probability that the two chits add up to s.
pair<long long, long long> totalChance(int a, int b, int s) {
    long long good = 0;
    for (int x = 1; x <= a; x++) {
        if (s - x >= 1 && s - x <= b) good++;  // viz: first
    }
    long long total = (int)((unsigned)a * (unsigned)b);
    long long g = __gcd(good, total);
    return {good / g, total / g};
}

int main() {
    int a, b, s;
    cin >> a >> b >> s;
    auto [p, q] = totalChance(a, b, s);
    cout << p << ' ' << q << '\n';
    return 0;
}
