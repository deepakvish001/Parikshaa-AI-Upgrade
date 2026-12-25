#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* ring has '.' and '#'. Return the number of winning (first pot, length) moves. */
int count_winning_moves(const char* ring, const int* sizes, int t) {
    int n = (int)strlen(ring);
    static int g[1205], runs[1205];
    static char seen[4096];
    g[0] = 0;
    for (int length = 1; length <= n; length++) {
        memset(seen, 0, sizeof(seen));
        for (int k = 0; k < t; k++)
            for (int i = 0; i + sizes[k] <= length; i++) seen[g[i] ^ g[length - sizes[k] - i]] = 1;
        int value = 0;
        while (seen[value]) value++;
        g[length] = value;
    }
    const char* hole = strchr(ring, '#');
    if (hole == NULL) {
        int zero = 0;
        for (int k = 0; k < t; k++) zero += g[n - sizes[k]] == 0;
        return n * zero;
    }
    int cut = (int)(hole - ring);
    int size = 0, run = 0, total = 0;
    for (int i = 1; i <= n; i++) {
        if (ring[(cut + i) % n] == '.') {
            run++;
        } else if (run > 0) {
            runs[size++] = run;
            total ^= g[run];
            run = 0;
        }
    }
    int cnt = 0;
    for (int r = 0; r < size; r++) {
        int length = runs[r], rest = total ^ g[length];
        for (int k = 0; k < t; k++)
            for (int i = 0; i + sizes[k] <= length; i++) cnt += (g[i] ^ g[length - sizes[k] - i]) == rest;
    }
    return cnt;
}

int main(void) {
    int n, t, sizes[5];
    static char ring[1205];
    if (scanf("%d %d", &n, &t) != 2) return 0;
    for (int i = 0; i < t; i++) scanf("%d", &sizes[i]);
    scanf("%1201s", ring);
    printf("%d\n", count_winning_moves(ring, sizes, t));
    return 0;
}
