#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i], b[i]: weighing and writing minutes of lot i+1. Returns the minute, writes the dropped lot. */
int skip_one(int n, const int* a, const int* b, int* lot) {
    int* value = malloc(n * sizeof(int));
    int* after = malloc((n + 1) * sizeof(int));
    int done = 0, rest = 0;
    for (int k = 0; k < n; k++) rest += b[k];
    for (int k = 0; k < n; k++) {
        done += a[k];
        value[k] = done + rest;
        rest -= b[k];
    }
    after[n] = -1000000000;
    for (int k = n - 1; k >= 0; k--) after[k] = value[k] > after[k + 1] ? value[k] : after[k + 1];
    int before = -1000000000, best = 2000000000;
    for (int j = 0; j < n; j++) {
        int x = before - b[j], y = after[j + 1] - a[j];
        int end = x > y ? x : y;
        if (end < 0) end = 0;
        if (end < best) { best = end; *lot = j + 1; }
        if (value[j] > before) before = value[j];
    }
    free(value);
    free(after);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = malloc(n * sizeof(int));
    int* b = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &b[i]);
    int lot = 0;
    int minute = skip_one(n, a, b, &lot);
    printf("%d %d\n", minute, lot);
    return 0;
}
