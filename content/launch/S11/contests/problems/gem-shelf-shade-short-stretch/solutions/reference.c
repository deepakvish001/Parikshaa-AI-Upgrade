#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the length of the shortest stretch that can make t and writes its start; -1 if there is none. */
int shortest_stretch(int n, int t, const int* a, int* start) {
    int code[30] = {0}, pos[30] = {0};
    int best = -1;
    for (int right = 1; right <= n; right++) {
        int x = a[right - 1], where = right;
        for (int bit = 29; bit >= 0; bit--) {
            if (!((x >> bit) & 1)) continue;
            if (!code[bit]) {
                code[bit] = x;
                pos[bit] = where;
                break;
            }
            if (pos[bit] < where) {
                int y = code[bit];
                code[bit] = x;
                x = y;
                int p = pos[bit];
                pos[bit] = where;
                where = p;
            }
            x ^= code[bit];
        }
        int rest = t, left = right;
        for (int bit = 29; bit >= 0; bit--) {
            if (((rest >> bit) & 1) && code[bit]) {
                rest ^= code[bit];
                if (pos[bit] < left) left = pos[bit];
            }
        }
        if (rest == 0 && (best < 0 || right - left + 1 < best)) {
            best = right - left + 1;
            *start = left;
        }
    }
    return best;
}

int main(void) {
    int n, t;
    if (scanf("%d %d", &n, &t) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int start = 0;
    int length = shortest_stretch(n, t, a, &start);
    if (length < 0) printf("-1\n");
    else printf("%d %d\n", length, start);
    free(a);
    return 0;
}
