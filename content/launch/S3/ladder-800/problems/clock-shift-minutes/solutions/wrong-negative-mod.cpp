#include <bits/stdc++.h>
using namespace std;

// Takes (now + d) % 1440 and prints it. When now + d is negative, C++ keeps the sign of
// the left side, so the remainder is negative too, and the time comes out as "-1:-30".
int main() {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    string out;
    char buf[32];
    while (t--) {
        int hh, mm;
        long long d;
        if (scanf("%d:%d %lld", &hh, &mm, &d) != 3) break;
        long long now = hh * 60 + mm;
        long long r = (now + d) % 1440;
        snprintf(buf, sizeof buf, "%02lld:%02lld\n", r / 60, r % 60);
        out += buf;
    }
    fputs(out.c_str(), stdout);
    return 0;
}
