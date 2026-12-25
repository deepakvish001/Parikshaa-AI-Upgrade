#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define B 320
#define T 100000
static int small_count[B + 1][B + 1], second_count[T + 1];
/* events has 3 * q numbers. Writes the answers into out and returns how many. */
int count_flashes(int q, const int* events, int* out) {
    int* lp = (int*)malloc(q * sizeof(int));
    int* lr = (int*)malloc(q * sizeof(int));
    int lamps = 0, m = 0;
    for (int j = 0; j < q; j++) {
        int kind = events[3 * j], a = events[3 * j + 1], b = events[3 * j + 2];
        if (kind == 3) {
            int total = second_count[a];
            for (int p = 1; p <= B; p++) total += small_count[p][a % p];
            out[m++] = total;
            continue;
        }
        int p, r, step = 1;
        if (kind == 1) { p = a; r = b; lp[lamps] = p; lr[lamps] = r; lamps++; }
        else { p = lp[a - 1]; r = lr[a - 1]; step = -1; }
        if (p <= B) small_count[p][r] += step;
        else
            for (int s = r; s <= T; s += p) second_count[s] += step;
    }
    free(lp);
    free(lr);
    return m;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int* events = (int*)malloc(3 * q * sizeof(int));
    int* out = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < 3 * q; i++) scanf("%d", &events[i]);
    int m = count_flashes(q, events, out);
    for (int i = 0; i < m; i++) printf("%d\n", out[i]);
    free(events);
    free(out);
    return 0;
}
