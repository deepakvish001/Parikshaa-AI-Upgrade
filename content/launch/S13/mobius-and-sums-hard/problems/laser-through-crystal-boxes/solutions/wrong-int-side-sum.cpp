#include <bits/stdc++.h>
using namespace std;

long long root(long long x) {
    long long r = (long long)sqrtl((long double)x);
    while (r * r > x) r--;
    while ((r + 1) * (r + 1) <= x) r++;
    return r;
}

// ordered triples with product at most m, counted from sorted ones
long long triples(long long m) {
    long long found = 0;
    for (long long a = 1; a * a * a <= m; a++) {
        long long q = m / a, r = root(q), inner = 0;
        for (long long b = a + 1; b <= r; b++) inner += q / b - b;
        found += 6 * inner + 3 * (q / a - a) + 3 * (r - a) + 1;
    }
    return found;
}

// Return the total number of lit cells over all boxes with a * b * c <= n.
long long litCells(long long n) {
    long long total = 0;
    for (long long a = 1; a * a * a <= n; a++) {
        long long q = n / a, r = root(q), part = 0;
        for (long long b = a + 1; b <= r; b++) {
            int c = (int)(q / b);
            part += 2 * (a + b) * (c - b) + (int)((unsigned)c * (unsigned)(c + 1)) - b * (b + 1);
        }
        long long d = q / a;
        part += 2 * a * (d - a) + (d * (d + 1) - a * (a + 1)) / 2;
        part += (r - a) * a + r * (r + 1) - a * (a + 1) + a;
        total += 3 * part;  // viz: sides
    }
    int top = (int)root(n);
    vector<long long> phi(top + 1);
    for (int i = 0; i <= top; i++) phi[i] = i;
    for (int p = 2; p <= top; p++) {
        if (phi[p] != p) continue;
        for (int j = p; j <= top; j += p) phi[j] -= phi[j] / p;
    }
    for (long long g = 1; g * g <= n; g++) {
        total -= 3 * phi[g] * triples(n / (g * g));  // viz: two
    }
    for (long long g = 1; g * g * g <= n; g++) {
        total += phi[g] * triples(n / (g * g * g));  // viz: three
    }
    return total;
}

int main() {
    long long n;
    cin >> n;
    cout << litCells(n) << '\n';
    return 0;
}
