#include <bits/stdc++.h>
using namespace std;

pair<long long, long long> recordLows(long long N, long long m, long long a, long long b) {
    long long reading = b, day = 0, total = 1;
    long long down = (m - a) % m, downDays = 1;
    long long up = m, upDays = 0;
    while (reading && down) {
        if (down <= reading) {
            long long times = std::min(reading / down, (N - 1 - day) / downDays);
            if (times == 0) break;
            day += times * downDays;
            reading -= times * down;
            total += times;  // viz: jump
        } else if (down > up) {
            long long times = std::min((down - reading + up - 1) / up, (down - 1) / up);
            down -= times * up;
            downDays += times * upDays;
        } else {
            long long times = (up - 1) / down;
            if (times == 0) break;
            up -= times * down;
            upDays += times * downDays;
        }
    }
    return {total, day};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int T;
    cin >> T;
    while (T--) {
        long long N, m, a, b;
        cin >> N >> m >> a >> b;
        auto [total, day] = recordLows(N, m, a, b);
        cout << total << ' ' << day << '\n';
    }
    return 0;
}
