#include <bits/stdc++.h>
using namespace std;

int main() {
    const long long DAY = 24 * 60;  // 1440 minutes in a day
    int t;
    if (scanf("%d", &t) != 1) return 0;
    string out;
    char buf[16];
    while (t--) {
        int hh, mm;
        long long d;
        if (scanf("%d:%d %lld", &hh, &mm, &d) != 3) break;
        long long now = hh * 60 + mm;
        // In C++ (now + d) % DAY is negative when now + d is negative: add DAY once more.
        long long r = (now + d) % DAY;
        long long fixed = (r + DAY) % DAY;                                     // viz: shift
        snprintf(buf, sizeof buf, "%02lld:%02lld\n", fixed / 60, fixed % 60);
        out += buf;                                                            // viz: answer
    }
    fputs(out.c_str(), stdout);
    return 0;
}
