#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    long long K, T;
    cin >> n >> K >> T;
    map<long long, long long> rod;
    for (int i = 0; i < n; i++) {
        long long a, p;
        cin >> a >> p;
        if (!rod.count(a) || rod[a] > p) rod[a] = p;
    }
    long long best = LLONG_MAX;
    for (auto [a, p] : rod) {
        if (a * K == T) best = min(best, p * K);
        for (auto [b, q] : rod) {
            if (b <= a) continue;
            long long over = T - a * K;
            if (over < 0 || over % (b - a)) continue;
            long long y = over / (b - a);
            if (y <= K) best = min(best, y * q + (K - y) * p);
        }
    }
    cout << (best == LLONG_MAX ? -1 : best) << '\n';
}
