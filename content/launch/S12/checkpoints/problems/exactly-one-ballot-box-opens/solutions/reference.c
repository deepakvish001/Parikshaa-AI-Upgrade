#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* key[0..n-1]. Returns the number of blocks that open exactly one of the boxes a and b. */
long long one_box_blocks(int n, int a, int b, const int* key) {
    int basis[30] = {0}, seen[30] = {0};
    int cancel = 0;
    long long total = 0;
    for (int r = 1; r <= n; r++) {
        int x = key[r - 1], where = r;
        while (x) {
            int h = 31 - __builtin_clz(x);
            if (!basis[h]) {
                basis[h] = x;
                seen[h] = where;
                break;
            }
            if (seen[h] < where) {
                int t = basis[h];
                basis[h] = x;
                x = t;
                t = seen[h];
                seen[h] = where;
                where = t;
            }
            x ^= basis[h];
        }
        if (!x && where > cancel) cancel = where;
        int ends[2], codes[2] = {a, b};
        for (int k = 0; k < 2; k++) {
            int code = codes[k];
            int left = code ? r : cancel;
            while (code) {
                int h = 31 - __builtin_clz(code);
                if (!basis[h]) {
                    left = 0;
                    break;
                }
                code ^= basis[h];
                if (seen[h] < left) left = seen[h];
            }
            ends[k] = left;
        }
        total += ends[0] > ends[1] ? ends[0] - ends[1] : ends[1] - ends[0];
    }
    return total;
}

int main(void) {
    int n, a, b;
    if (scanf("%d %d %d", &n, &a, &b) != 3) return 0;
    int* key = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &key[i]);
    printf("%lld\n", one_box_blocks(n, a, b, key));
    return 0;
}
