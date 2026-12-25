#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void overlap(const long long* p, const long long* q, long long* r) {
    r[0] = p[0] > q[0] ? p[0] : q[0];
    r[1] = p[1] > q[1] ? p[1] : q[1];
    r[2] = p[2] < q[2] ? p[2] : q[2];
    r[3] = p[3] < q[3] ? p[3] : q[3];
    if (r[2] < r[0]) r[2] = r[0];
    if (r[3] < r[1]) r[3] = r[1];
}

static long long area_of(const long long* r) {
    return (r[2] - r[0]) * (r[3] - r[1]);
}

/* Each rectangle is x1, y1, x2, y2. Returns the visible mat area. */
long long visible_area(const long long* a, const long long* b, const long long* table) {
    long long ab[4], at[4], bt[4], abt[4];
    overlap(a, b, ab);
    overlap(a, table, at);
    overlap(b, table, bt);
    overlap(ab, table, abt);
    return area_of(a) + area_of(b) - area_of(ab) - area_of(at) - area_of(bt) + area_of(abt);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long r[3][4];
        for (int i = 0; i < 3; i++)
            for (int j = 0; j < 4; j++) scanf("%lld", &r[i][j]);
        printf("%lld\n", visible_area(r[0], r[1], r[2]));
    }
    return 0;
}
