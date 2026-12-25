#include <bits/stdc++.h>
using namespace std;

pair<long long, long long> unitShares(long long p, long long q) {
    long long count_ = 0, best = 0;
    for (long long x = q / p + 1; x <= (3 * q - 1) / p; x++) {
        long long n = p * x - q, d = q * x;
        for (long long y = std::max(x + 1, d / n + 1); y <= (2 * d - 1) / n; y++) {
            long long over = n * y - d;
            if ((int)((int)d * (int)y) % over == 0) {  // viz: pair
                long long z = d * y / over;
                count_++;
                if (best == 0 || z < best) best = z;
            }
        }
    }
    return {count_, best};
}

int main() {
    long long p, q;
    cin >> p >> q;
    auto answer = unitShares(p, q);
    cout << answer.first << ' ' << answer.second << '\n';
    return 0;
}
