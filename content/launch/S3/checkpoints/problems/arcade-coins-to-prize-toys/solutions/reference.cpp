#include <bits/stdc++.h>
using namespace std;

pair<long long, long long> countPrizes(long long m, long long c, long long w, long long p) {
    long long games = m / c;  // viz: play
    long long tickets = games * w;
    return {tickets / p, tickets % p};  // viz: trade
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long m, c, w, p;
        cin >> m >> c >> w >> p;
        auto [toys, left] = countPrizes(m, c, w, p);
        cout << toys << ' ' << left << '\n';
    }
    return 0;
}
