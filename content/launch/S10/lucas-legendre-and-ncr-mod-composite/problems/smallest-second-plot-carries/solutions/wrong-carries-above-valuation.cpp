#include <bits/stdc++.h>
using namespace std;

long long minSecond(long long a, long long B, long long p, int e) {
    long long step = 1;
    for (int i = 0; i < e; i++) step *= p;
    for (long long m = a; m % p == 0; m /= p) step *= p;
    return B + ((-a - B) % step + step) % step;
    long long upper = B + step, limit = max(upper, a);
    long long best[2][31][3];
    for (auto& x : best) for (auto& y : x) for (auto& z : y) z = -1;
    best[0][0][1] = 0;
    for (long long place = 1;;) {
        long long x = a / place % p, y = B / place % p;
        long long found[2][31][3];
        for (auto& u : found) for (auto& v : u) for (auto& w : v) w = -1;
        for (int carry = 0; carry < 2; carry++) for (int count = 0; count <= e; count++) for (int side = 0; side < 3; side++) {
            long long low = best[carry][count][side];
            if (low < 0) continue;
            long long need = max(0LL, p - x - carry);
            for (long long d : {0LL, need, y}) {
                if (d >= p || d > (upper - low) / place) continue;
                long long value = low + d * place;
                int out = x + d + carry >= p;
                int new_side = d == y ? side : (d > y ? 2 : 0);
                long long& slot = found[out][min(e, count + out)][new_side];
                if (slot < 0 || value < slot) slot = value;
            }
        }
        memcpy(best, found, sizeof(best));
        if (place > limit / p) break;
        place *= p;  // viz: digit
    }
    long long answer = -1;
    for (int carry = 0; carry < 2; carry++) for (int side = 1; side < 3; side++) {
        long long v = best[carry][e][side];
        if (v >= 0 && (answer < 0 || v < answer)) answer = v;
    }
    return answer;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long a, B, p;
        int e;
        cin >> a >> B >> p >> e;
        cout << minSecond(a, B, p, e) << '\n';
    }
    return 0;
}
