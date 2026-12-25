#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int ways[10];

static void walk(int at, int used, int length, int weight) {
    ways[length] += weight;
    for (int to = 0; to < 9; to++) {
        if (used >> to & 1) continue;
        int over = (at / 3 + to / 3) % 2 == 0 && (at % 3 + to % 3) % 2 == 0;
        if (over && !(used >> ((at + to) / 2) & 1)) continue;
        walk(to, used | 1 << to, length + 1, weight);
    }
}

/* Return how many patterns have between m and n dots. */
long long count_patterns(int m, int n) {
    if (ways[1] == 0) {
        walk(0, 1 << 0, 1, 4);
        walk(1, 1 << 1, 1, 4);
        walk(4, 1 << 4, 1, 1);
    }
    long long total = 0;
    for (int length = m; length <= n; length++) total += ways[length];
    return total;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int m, n;
        if (scanf("%d %d", &m, &n) != 2) return 0;
        printf("%lld\n", count_patterns(m, n));
    }
    return 0;
}
