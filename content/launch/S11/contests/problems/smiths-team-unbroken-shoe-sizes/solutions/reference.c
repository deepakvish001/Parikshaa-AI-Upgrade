#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* boss[i] and size[i] for smiths i = 1..n (boss[1] is 0). Write the n answers into answer[0..n-1]. */
typedef struct {
    int* key;
    int* len;
    int cap, used;
} Set;

static int slot(const Set* s, int x) {
    unsigned h = (unsigned)x * 2654435761u;
    h ^= h >> 16;
    int at = (int)(h & (unsigned)(s->cap - 1));
    while (s->key[at] != 0 && s->key[at] != x) at = (at + 1) & (s->cap - 1);
    return at;
}

static int get(const Set* s, int x) {
    if (x <= 0) return 0;
    int at = slot(s, x);
    return s->key[at] ? s->len[at] : 0;
}

static void put(Set* s, int x, int value) {
    int at = slot(s, x);
    if (s->key[at] == 0) {
        if (2 * (s->used + 1) > s->cap) {
            Set bigger = {calloc(2 * s->cap, sizeof(int)), malloc(2 * s->cap * sizeof(int)), 2 * s->cap, s->used};
            for (int i = 0; i < s->cap; i++)
                if (s->key[i]) {
                    int to = slot(&bigger, s->key[i]);
                    bigger.key[to] = s->key[i];
                    bigger.len[to] = s->len[i];
                }
            free(s->key);
            free(s->len);
            *s = bigger;
            at = slot(s, x);
        }
        s->key[at] = x;
        s->used++;
    }
    s->len[at] = value;
}
void longest_runs(int n, const int* boss, const int* size, int* answer) {
    Set* runs = malloc((n + 1) * sizeof(Set));
    int* best = malloc((n + 1) * sizeof(int));
    for (int i = 1; i <= n; i++) {
        Set one = {calloc(4, sizeof(int)), malloc(4 * sizeof(int)), 4, 0};
        runs[i] = one;
        put(&runs[i], size[i], 1);
        best[i] = 1;
    }
    for (int i = n; i >= 1; i--) {
        answer[i - 1] = best[i];
        int p = boss[i];
        if (p == 0) continue;
        if (runs[i].used > runs[p].used) {
            Set swap = runs[i];
            runs[i] = runs[p];
            runs[p] = swap;
        }
        Set* big = &runs[p];
        int top = best[p] > best[i] ? best[p] : best[i];
        for (int k = 0; k < runs[i].cap; k++) {
            int x = runs[i].key[k];
            if (x == 0 || get(big, x)) continue;
            int left = get(big, x - 1);
            int right = get(big, x + 1);
            int length = left + right + 1;
            put(big, x, length);
            put(big, x - left, length);
            put(big, x + right, length);
            if (length > top) top = length;
        }
        best[p] = top;
        free(runs[i].key);
        free(runs[i].len);
    }
    free(runs);
    free(best);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* boss = calloc(n + 1, sizeof(int));
    int* size = calloc(n + 1, sizeof(int));
    int* answer = malloc(n * sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &boss[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &size[i]);
    longest_runs(n, boss, size, answer);
    for (int i = 0; i < n; i++) printf("%d%c", answer[i], i + 1 < n ? ' ' : '\n');
    free(boss);
    free(size);
    free(answer);
    return 0;
}
