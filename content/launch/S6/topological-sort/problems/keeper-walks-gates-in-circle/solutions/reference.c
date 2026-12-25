#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void heap_push(int* h, int* len, int x) {
    int i = (*len)++;
    while (i > 0 && h[(i - 1) / 2] > x) { h[i] = h[(i - 1) / 2]; i = (i - 1) / 2; }
    h[i] = x;
}
static int heap_pop(int* h, int* len) {
    int top = h[0], x = h[--(*len)], i = 0;
    for (;;) {
        int c = 2 * i + 1;
        if (c >= *len) break;
        if (c + 1 < *len && h[c + 1] < h[c]) c++;
        if (h[c] >= x) break;
        h[i] = h[c];
        i = c;
    }
    h[i] = x;
    return top;
}
/* Fill order and return the number of rounds, or return -1. */
int keeper_rounds(int n, int m, const int* u, const int* v, int* order) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* link = (int*)calloc(m + 1, sizeof(int));
    int* waiting = (int*)calloc(n + 1, sizeof(int));
    int* ahead = (int*)malloc((n + 1) * sizeof(int));
    int* behind = (int*)malloc((n + 1) * sizeof(int));
    int a = 0, b = 0, done = 0, rounds = 1;
    for (int i = 0; i < m; i++) {
        link[i + 1] = head[u[i]];
        head[u[i]] = i + 1;
        waiting[v[i]]++;
    }
    for (int g = 1; g <= n; g++)
        if (waiting[g] == 0) heap_push(ahead, &a, g);
    while (a > 0 || b > 0) {
        if (a == 0) {
            int* t = ahead;
            ahead = behind;
            behind = t;
            a = b;
            b = 0;
            rounds++;
        }
        int g = heap_pop(ahead, &a);
        order[done++] = g;
        for (int e = head[g]; e; e = link[e]) {
            int w = v[e - 1];
            if (--waiting[w] == 0) {
                if (w > g) heap_push(ahead, &a, w);
                else heap_push(behind, &b, w);
            }
        }
    }
    free(head); free(link); free(waiting); free(ahead); free(behind);
    return done < n ? -1 : rounds;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* order = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    int rounds = keeper_rounds(n, m, u, v, order);
    printf("%d\n", rounds);
    if (rounds != -1) {
        for (int i = 0; i < n; i++) printf("%d ", order[i]);
        printf("\n");
    }
    return 0;
}
