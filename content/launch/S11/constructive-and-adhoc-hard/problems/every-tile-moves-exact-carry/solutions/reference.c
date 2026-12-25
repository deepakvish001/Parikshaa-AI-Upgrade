#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* s holds '+' and '-'. Returns a malloc'd p (1-based new places) with exactly S steps, or NULL if none. */
int* carry_tiles(const char* s, long long S) {
    int n = (int)strlen(s);
    if (s[0] != '+' || s[n - 1] != '-' || S % 2 != 0) return NULL;
    long long half = S / 2, low_sum = 0, high_sum = 0;
    int* low = (int*)malloc(n * sizeof(int));
    int* high = (int*)malloc(n * sizeof(int));
    int* above = (int*)calloc(n + 1, sizeof(int));
    int* f = (int*)malloc(n * sizeof(int));
    int plus = 0, minus = 0;
    for (int t = 0; t < n; t++) minus += s[t] == '-';
    for (int t = 0; t < n; t++) {
        low[t] = s[t] == '+' || (t + 1 < n && s[t + 1] == '-');
        if (s[t] == '+') plus++;
        else minus--;
        high[t] = plus < minus ? plus : minus;
        low_sum += low[t];
        high_sum += high[t];
        if (high[t] > 0) above[high[t] - 1]++;
    }
    if (half < low_sum || half > high_sum) return NULL;
    for (int v = n - 1; v >= 0; v--) above[v] += above[v + 1];
    long long total = low_sum, size = 0;
    int level = 0;
    for (int t = 0; t < n; t++) size += high[t] > 0 && low[t] == 0;
    while (total + size <= half && (level == 0 || size > 0)) {
        total += size;
        level++;
        size = above[level];
    }
    char* is_free = (char*)calloc(n, 1);
    for (int t = 0; t < n; t++) {
        int clamped = high[t] < level ? high[t] : level;
        f[t] = low[t] > clamped ? low[t] : clamped;
        is_free[t] = high[t] > level && f[t] == level;
    }
    int* wait = (int*)calloc(n, sizeof(int));
    int* ready = (int*)malloc(n * sizeof(int));
    int top = 0;
    for (int t = 0; t < n; t++) {
        if (!is_free[t]) continue;
        wait[t] = (s[t] == '-' && t > 0 && is_free[t - 1]) + (t + 1 < n && s[t + 1] == '+' && is_free[t + 1]);
        if (wait[t] == 0) ready[top++] = t;
    }
    for (long long extra = half - total; extra > 0; extra--) {
        int t = ready[--top];
        f[t]++;
        if (t + 1 < n && s[t + 1] == '-' && is_free[t + 1] && --wait[t + 1] == 0) ready[top++] = t + 1;
        if (t > 0 && s[t] == '+' && is_free[t - 1] && --wait[t - 1] == 0) ready[top++] = t - 1;
    }
    int* p = (int*)calloc(n, sizeof(int));
    int* open_tiles = (int*)malloc(n * sizeof(int));
    int* open_places = (int*)malloc(n * sizeof(int));
    int tiles = 0, places = 0, before = 0;
    for (int t = 0; t < n; t++) {
        int step = f[t] - before;
        if (s[t] == '+') {
            if (step == 0) p[open_tiles[--tiles]] = t + 1;
            else open_places[places++] = t + 1;
            open_tiles[tiles++] = t;
        } else {
            p[t] = open_places[--places];
            if (step < 0) p[open_tiles[--tiles]] = t + 1;
            else open_places[places++] = t + 1;
        }
        before = f[t];
    }
    free(low);
    free(high);
    free(above);
    free(f);
    free(is_free);
    free(wait);
    free(ready);
    free(open_tiles);
    free(open_places);
    return p;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static char s[100005];
    while (t--) {
        long long S;
        if (scanf("%100004s %lld", s, &S) != 2) return 0;
        int* p = carry_tiles(s, S);
        if (p == NULL) {
            puts("-1");
            continue;
        }
        int n = (int)strlen(s);
        for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", p[i]);
        putchar('\n');
        free(p);
    }
    return 0;
}
