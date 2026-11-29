#include <bits/stdc++.h>
using namespace std;

// One report: a spot on the city grid. operator< sorts by x, then y, so equal points end up
// next to each other; operator== says when 2 reports are the same spot (both fields equal).
struct Point {
    int x, y;
    bool operator<(const Point& o) const {
        if (x != o.x) return x < o.x;
        return y < o.y;
    }
    bool operator==(const Point& o) const { return x == o.x && y == o.y; }
};

static char buf[1 << 22];
static size_t len, pos;

int nextInt() {
    while (pos < len && buf[pos] != '-' && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    bool negative = false;
    if (buf[pos] == '-') {
        negative = true;
        pos++;
    }
    int value = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return negative ? -value : value;
}

int main() {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = nextInt();
    vector<Point> pts(n);
    for (int i = 0; i < n; i++) {
        int x = nextInt();
        int y = nextInt();
        pts[i] = {x, y};
    }
    sort(pts.begin(), pts.end());   // viz: sort
    long long pairs = 0;   // up to 2 * 10^5 * (2 * 10^5 - 1) / 2, about 2 * 10^10: past int
    int start = 0;
    for (int i = 1; i <= n; i++) {
        if (i == n || !(pts[i] == pts[start])) {
            long long f = i - start;
            pairs += f * (f - 1) / 2;   // viz: run
            start = i;
        }
    }
    printf("%lld\n", pairs);
    return 0;
}
