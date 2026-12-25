#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long first[4], second[4];
static int who[4];

static void add_bound(int s, long long value, int i) {
    if (value > first[s]) { second[s] = first[s]; first[s] = value; who[s] = i; }
    else if (value > second[s]) second[s] = value;
}

static long long bound_without(int s, int skip) {
    return skip == who[s] ? second[s] : first[s];
}

static long long crossings(int skip) {
    long long a = bound_without(0, skip), b = -bound_without(1, skip);
    long long c = bound_without(2, skip), d = -bound_without(3, skip);
    if (a > b || c > d) return 0;
    long long eu = (b >> 1) - ((a - 1) >> 1);
    long long ev = (d >> 1) - ((c - 1) >> 1);
    return eu * ev + (b - a + 1 - eu) * (d - c + 1 - ev);
}
/* towers[i] = {x, y, r}. Return the number of possible crossings. */
long long count_spots(int n, int (*towers)[3]) {
    for (int s = 0; s < 4; s++) { first[s] = second[s] = -(1LL << 60); who[s] = -1; }
    for (int i = 0; i < n; i++) {
        long long x = towers[i][0], y = towers[i][1], r = towers[i][2];
        add_bound(0, x + y - r, i); add_bound(1, -x - y - r, i);
        add_bound(2, x - y - r, i); add_bound(3, y - x - r, i);
    }
    long long everyone = crossings(-1), total = everyone;
    for (int i = 0; i < n; i++) total += crossings(i) - everyone;
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int (*towers)[3] = malloc(n * sizeof *towers);
    for (int i = 0; i < n; i++) scanf("%d %d %d", &towers[i][0], &towers[i][1], &towers[i][2]);
    printf("%lld\n", count_spots(n, towers));
    free(towers);
    return 0;
}
