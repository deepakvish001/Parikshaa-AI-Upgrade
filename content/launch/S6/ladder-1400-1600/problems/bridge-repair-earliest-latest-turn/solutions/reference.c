#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int reach(int n, const int* head, const int* next, const int* to, int x) {
    char* seen = (char*)calloc(n + 1, 1);
    int* todo = (int*)malloc(sizeof(int) * (n + 1));
    int size = 1;
    seen[x] = 1;
    todo[0] = x;
    for (int k = 0; k < size; k++)
        for (int e = head[todo[k]]; e > 0; e = next[e])
            if (!seen[to[e]]) {
                seen[to[e]] = 1;
                todo[size++] = to[e];
            }
    free(seen);
    free(todo);
    return size - 1;
}

/* rule i says eu[i] before ev[i]. Writes the earliest and latest day, or -1 and -1. */
void turn_range(int n, int m, const int* eu, const int* ev, int x, int* first, int* last) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* back = (int*)calloc(n + 1, sizeof(int));
    int* next = (int*)malloc(sizeof(int) * (m + 1));
    int* to = (int*)malloc(sizeof(int) * (m + 1));
    int* bnext = (int*)malloc(sizeof(int) * (m + 1));
    int* bto = (int*)malloc(sizeof(int) * (m + 1));
    int* waiting = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(sizeof(int) * (n + 1));
    for (int i = 0; i < m; i++) {
        int e = i + 1;
        to[e] = ev[i];
        next[e] = head[eu[i]];
        head[eu[i]] = e;
        bto[e] = eu[i];
        bnext[e] = back[ev[i]];
        back[ev[i]] = e;
        waiting[ev[i]]++;
    }
    int size = 0;
    for (int i = 1; i <= n; i++)
        if (waiting[i] == 0) order[size++] = i;
    for (int k = 0; k < size; k++)
        for (int e = head[order[k]]; e > 0; e = next[e])
            if (--waiting[to[e]] == 0) order[size++] = to[e];
    if (size < n) {
        *first = -1;
        *last = -1;
    } else {
        *first = reach(n, back, bnext, bto, x) + 1;
        *last = n - reach(n, head, next, to, x);
    }
    free(head);
    free(back);
    free(next);
    free(to);
    free(bnext);
    free(bto);
    free(waiting);
    free(order);
}

int main(void) {
    int n, m, x;
    if (scanf("%d %d %d", &n, &m, &x) != 3) return 0;
    int* eu = (int*)malloc(sizeof(int) * (m + 1));
    int* ev = (int*)malloc(sizeof(int) * (m + 1));
    for (int i = 0; i < m; i++) scanf("%d %d", &eu[i], &ev[i]);
    int first, last;
    turn_range(n, m, eu, ev, x, &first, &last);
    printf("%d %d\n", first, last);
    free(eu);
    free(ev);
    return 0;
}
