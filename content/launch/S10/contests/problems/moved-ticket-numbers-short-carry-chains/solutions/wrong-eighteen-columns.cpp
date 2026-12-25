#include <bits/stdc++.h>
using namespace std;

// Count the x in [l, r] for which adding k never carries more than c columns in a row.
long long safeTickets(long long l, long long r, long long k, int c) {
    auto width = [](long long v) {
        int w = 1;
        while (v >= 10) v /= 10, w++;
        return w;
    };
    auto upto = [&](long long top) -> long long {
        if (top < 0) return 0;
        int columns = std::min(18, std::max(width(top), width(k)));
        vector<long long> ways(2 * c + 2, 0);
        ways[1] = 1;
        long long a = top, b = k;
        for (int i = 0; i < columns; i++) {
            vector<long long> next_ways(2 * c + 2, 0);
            for (int state = 0; state < 2 * c + 2; state++) {
                if (!ways[state]) continue;
                int run = state / 2, low = state % 2;
                for (int d = 0; d < 10; d++) {
                    int longer = d + b % 10 + (run > 0) >= 10 ? run + 1 : 0;
                    if (longer > c) continue;
                    int fits = d < a % 10 || (d == a % 10 && low);
                    next_ways[longer * 2 + fits] += ways[state];
                }
            }
            ways = next_ways;  // viz: column
            a /= 10;
            b /= 10;
        }
        long long total = 0;
        for (int run = 0; run <= c; run++) total += ways[run * 2 + 1];
        return total;  // viz: total
    };
    return upto(r) - upto(l - 1);
}

int main() {
    long long l, r, k;
    int c;
    cin >> l >> r >> k >> c;
    cout << safeTickets(l, r, k, c) << '\n';
    return 0;
}
