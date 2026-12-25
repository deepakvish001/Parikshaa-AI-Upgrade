#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int start_of[205], degree_of[205], list_of[20005], owner_of[405];
static char seen_at[405];

static int place(int x, int holder) {
    for (int i = start_of[x]; i < start_of[x] + degree_of[x]; i++) {
        int y = list_of[i];
        if (seen_at[y]) continue;
        seen_at[y] = 1;
        if (owner_of[y] < 0 || place(owner_of[y], owner_of[y])) {
            owner_of[y] = holder;
            return 1;
        }
    }
    return 0;
}
/* Costume ys[i] fits actor xs[i], both from 1. Returns the largest safe t, or -1. */
int safe_losses(int a, int b, int k, const int* xs, const int* ys) {
    for (int i = 0; i < a; i++) degree_of[i] = 0;
    for (int i = 0; i < k; i++) degree_of[xs[i] - 1]++;
    for (int i = 0, at = 0; i < a; i++) {
        start_of[i] = at;
        at += degree_of[i];
        degree_of[i] = 0;
    }
    for (int i = 0; i < k; i++) {
        int x = xs[i] - 1;
        list_of[start_of[x] + degree_of[x]++] = ys[i] - 1;
    }
    for (int i = 0; i < b; i++) owner_of[i] = -1;
    for (int x = 0; x < a; x++) {
        memset(seen_at, 0, sizeof(seen_at));
        if (!place(x, x)) return -1;
    }
    int best = b;
    int saved[405];
    for (int x = 0; x < a; x++) {
        memcpy(saved, owner_of, sizeof(int) * b);
        int extra = 0;
        while (extra < best) {
            memset(seen_at, 0, sizeof(seen_at));
            if (!place(x, x)) break;
            extra++;
        }
        best = extra;
        memcpy(owner_of, saved, sizeof(int) * b);
    }
    return best;
}

int main(void) {
    int a, b, k;
    if (scanf("%d %d %d", &a, &b, &k) != 3) return 0;
    static int xs[20005], ys[20005];
    for (int i = 0; i < k; i++) scanf("%d %d", &xs[i], &ys[i]);
    printf("%d\n", safe_losses(a, b, k, xs, ys));
    return 0;
}
