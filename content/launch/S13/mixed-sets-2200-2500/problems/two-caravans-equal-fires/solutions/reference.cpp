#include <bits/stdc++.h>
using namespace std;

long long countCamps(int A, int B) {
    int top = min(A, B);
    vector<int> mu(top + 1, 1);
    vector<char> prime(top + 1, 1);
    for (int p = 2; p <= top; p++) {
        if (!prime[p]) continue;
        for (int x = p; x <= top; x += p) {
            prime[x] = 0;
            mu[x] = -mu[x];
        }
        for (long long x = (long long)p * p; x <= top; x += (long long)p * p) mu[x] = 0;
    }
    long long total = 0;
    for (int g = 1; g <= top && g * g <= A + B; g++) {
        long long here = 0;
        for (int d = 1; d <= top / g; d++) {
            if (mu[d] == 0) continue;
            long long u = A / g / d, v = B / g / d, step = g / __gcd(g, d);
            long long rest = u % step, over = v % step;
            long long pairs = u / step * v + rest * (v / step);
            if (rest + over >= step) pairs += rest + over - step + 1;
            here += mu[d] * pairs;
        }
        total += here;  // viz: size
    }
    return total;
}

int main() {
    int A, B;
    cin >> A >> B;
    cout << countCamps(A, B) << '\n';
    return 0;
}
