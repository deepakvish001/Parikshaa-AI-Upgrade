#include <bits/stdc++.h>
using namespace std;

vector<long long> stopCounts(long long n, int p) {
    vector<vector<long long>> small(p);
    for (int d = 0; d < p; d++) {
        small[d].assign(d + 1, 1);
        for (int j = 1; j < d; j++) small[d][j] = (long long)((unsigned long long)small[d - 1][j - 1] + (unsigned long long)small[d - 1][j]);
    }
    vector<long long> ways(p, 0);
    ways[1] = 1;
    for (long long rest = n; rest > 0; rest /= p) {
        int d = rest % p;
        vector<long long> next_ways(p, 0);
        for (int j = 0; j <= d; j++) {
            long long c = ((small[d][j] % p) + p) % p;
            for (int x = 1; x < p; x++) next_ways[x * c % p] += ways[x];
        }
        ways = next_ways;
    }
    long long used = 0;
    for (int x = 1; x < p; x++) used += ways[x];
    ways[0] = n + 1 - used;
    return ways;
}

int main() {
    long long n;
    int p;
    cin >> n >> p;
    vector<long long> counts = stopCounts(n, p);
    for (int x = 0; x < p; x++) cout << counts[x] << (x + 1 < p ? ' ' : '\n');
    return 0;
}
