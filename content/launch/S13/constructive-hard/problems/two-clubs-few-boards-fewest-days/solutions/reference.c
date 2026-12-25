#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *at, *first_end, *second_end, *path, width;
#define AT(x, d) at[(x) * width + (d)]

/* the games of days p and q that hang together, from player x who is free on day q */
static int walk(int x, int p, int q) {
    int len = 0, now = p;
    while (AT(x, now) >= 0) {
        int game = AT(x, now);
        path[len++] = game;
        x = first_end[game] + second_end[game] - x;
        now = p + q - now;
    }
    return len;
}

static void turn(int len, int p, int q, int* day) {
    for (int i = 0; i < len; i++) {
        int g = path[i];
        AT(first_end[g], day[g]) = -1;
        AT(second_end[g], day[g]) = -1;
    }
    for (int i = 0; i < len; i++) {
        int g = path[i];
        day[g] = p + q - day[g];
        AT(first_end[g], day[g]) = g;
        AT(second_end[g], day[g]) = g;
    }
}

/* x[i], y[i] are the players of game i, from 1. Writes the day of each game, returns the number of days. */
int plan_days(int a, int b, int k, int m, const int* x, const int* y, int* day) {
    int days = (m + k - 1) / k;
    int* load = (int*)calloc(a + b, sizeof(int));
    first_end = (int*)malloc(m * sizeof(int));
    second_end = (int*)malloc(m * sizeof(int));
    path = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) {
        first_end[i] = x[i] - 1;
        second_end[i] = a + y[i] - 1;
        if (++load[first_end[i]] > days) days = load[first_end[i]];
        if (++load[second_end[i]] > days) days = load[second_end[i]];
    }
    width = days;
    at = (int*)malloc((size_t)(a + b) * days * sizeof(int));
    for (int i = 0; i < (a + b) * days; i++) at[i] = -1;
    for (int i = 0; i < m; i++) {
        int u = first_end[i], v = second_end[i], p = 0, q = 0;
        while (AT(u, p) >= 0) p++;
        while (AT(v, q) >= 0) q++;
        if (AT(v, p) >= 0) turn(walk(v, p, q), p, q, day);
        day[i] = p;
        AT(u, p) = i;
        AT(v, p) = i;
    }
    int* held = (int*)calloc(days, sizeof(int));
    for (int i = 0; i < m; i++) held[day[i]]++;
    int q = 0;
    for (int p = 0; p < days; p++) {
        while (held[p] > k) {
            while (held[q] >= k) q++;
            for (int s = 0; s < a && held[p] > k && held[q] < k; s++) {
                if (AT(s, p) < 0 || AT(s, q) >= 0) continue;
                int len = walk(s, p, q);
                if (len % 2 == 1) {
                    turn(len, p, q, day);
                    held[p]--;
                    held[q]++;
                }
            }
        }
    }
    for (int i = 0; i < m; i++) day[i]++;
    free(load);
    free(held);
    free(at);
    free(first_end);
    free(second_end);
    free(path);
    return days;
}

int main(void) {
    int a, b, m, k;
    if (scanf("%d %d %d %d", &a, &b, &m, &k) != 4) return 0;
    int* x = (int*)malloc(m * sizeof(int));
    int* y = (int*)malloc(m * sizeof(int));
    int* day = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) {
        if (scanf("%d %d", &x[i], &y[i]) != 2) return 0;
    }
    printf("%d\n", plan_days(a, b, k, m, x, y, day));
    for (int i = 0; i < m; i++) printf("%d ", day[i]);
    printf("\n");
    free(x);
    free(y);
    free(day);
    return 0;
}
