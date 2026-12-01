#include <stdio.h>
#include <stdlib.h>

/* Knockout rounds, simulated in place: the winner of pair i is written to slot i/2. */
static long long s[65537];

static int beats(int a, int b) {
    return s[a] > s[b] || (s[a] == s[b] && a > b);
}

int main(void) {
    int k;
    if (scanf("%d", &k) != 1) return 0;
    int n = 1 << k;
    for (int i = 1; i <= n; i++)
        if (scanf("%lld", &s[i]) != 1) return 0;
    int *alive = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) alive[i] = i + 1;
    char *rounds = malloc(8 * (size_t)n + 16);
    size_t len = 0;
    int size = n;
    while (size > 1) {
        for (int i = 0; i < size; i += 2) {
            int a = alive[i], b = alive[i + 1];
            int w = beats(a, b) ? a : b;
            int l = (w == a) ? b : a;
            s[w] -= s[l] / 2;
            alive[i / 2] = w;
        }
        size /= 2;
        for (int i = 0; i < size; i++)
            len += sprintf(rounds + len, i ? " %d" : "%d", alive[i]);
        rounds[len++] = '\n';
    }
    rounds[len] = '\0';
    printf("%d %lld\n", alive[0], s[alive[0]]);
    fputs(rounds, stdout);
    free(alive);
    free(rounds);
    return 0;
}
