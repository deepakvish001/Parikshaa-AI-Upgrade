#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define TOP 100001
static int mu[TOP], cnt[TOP], sz[TOP], dv[TOP][64];
int longest_wait(const int* beats, int n) {
    mu[1] = 1;
    for (int d = 1; d < TOP; d++) {
        for (int x = 2 * d; x < TOP; x += d) mu[x] -= mu[d];
        if (mu[d])
            for (int x = d; x < TOP; x += d) dv[x][sz[x]++] = d;
    }
    for (int i = 1; i < n; i++)
        for (int k = 0; k < sz[beats[i]]; k++) cnt[dv[beats[i]][k]]++;
    int best = 0;
    for (int i = 0; i < n; i++) {
        while (i + best + 1 < n) {
            int total = 0;
            for (int k = 0; k < sz[beats[i]]; k++) total += mu[dv[beats[i]][k]] * cnt[dv[beats[i]][k]];
            if (total <= 0) break;
            int gone = beats[i + best + 1];
            for (int k = 0; k < sz[gone]; k++) cnt[dv[gone][k]]--;
            best++;
        }
        if (i + best + 1 < n) {
            int gone = beats[i + best + 1];
            for (int k = 0; k < sz[gone]; k++) cnt[dv[gone][k]]--;
        }
    }
    return best > 0 ? best : -1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* beats = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &beats[i]);
    printf("%d\n", longest_wait(beats, n));
    free(beats);
    return 0;
}
