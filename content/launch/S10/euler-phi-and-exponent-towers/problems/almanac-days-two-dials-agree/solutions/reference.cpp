#include <bits/stdc++.h>
using namespace std;

long long agreeingDays(long long a, int m, int c, long long last) {
    vector<int> seen(m, 0);
    vector<int> powers = {0};
    long long v = a % m;
    while (seen[v] == 0) {
        seen[v] = powers.size();
        powers.push_back(v);
        v = v * a % m;
    }
    long long start = seen[v];
    long long period = (long long)powers.size() - start;
    long long count_ = 0;
    for (long long n = 1; n < start && n <= last; n++)
        if (powers[n] == (n + c) % m) count_++;
    long long g = __gcd(period, (long long)m);
    long long step = m / g;
    long long x0 = 1, x1 = 0, r0 = period / g % step, r1 = step;
    while (r1 != 0) {
        long long t = r0 / r1;
        r0 -= t * r1;
        swap(r0, r1);
        x0 -= t * x1;
        swap(x0, x1);
    }
    long long inverse = ((x0 % step) + step) % step;
    for (long long first = start; first < (long long)powers.size(); first++) {
        long long need = ((powers[first] - c - first) % m + m) % m;
        if (first > last || need % g != 0) continue;
        long long k = need / g * inverse % step;
        long long top = (last - first) / period;
        if (k <= top) count_ += (top - k) / step + 1;  // viz: class
    }
    return count_;
}

int main() {
    long long a, last;
    int m, c;
    cin >> a >> m >> c >> last;
    cout << agreeingDays(a, m, c, last) << '\n';
    return 0;
}
