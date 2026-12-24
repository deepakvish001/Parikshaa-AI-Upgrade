#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return 0 if impossible, 1 if unique (fill order), 2 if many (set *step). */
int reading_order(int n, int m, const int* u, const int* v, int* order, int* step) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* link = (int*)calloc(m + 1, sizeof(int));
    int* waiting = (int*)calloc(n + 1, sizeof(int));
    int* ready = (int*)malloc((n + 1) * sizeof(int));
    int top = 0, done = 0;
    *step = 0;
    for (int i = 0; i < m; i++) {
        link[i + 1] = head[u[i]];
        head[u[i]] = i + 1;
        waiting[v[i]]++;
    }
    for (int x = 1; x <= n; x++)
        if (waiting[x] == 0) ready[top++] = x;
    while (top > 0) {
        if (top > 1 && *step == 0) *step = done + 1;
        int note = ready[--top];
        order[done++] = note;
        for (int e = head[note]; e; e = link[e])
            if (--waiting[v[e - 1]] == 0) ready[top++] = v[e - 1];
    }
    free(head); free(link); free(waiting); free(ready);
    if (done < n) return 0;
    return *step ? 2 : 1;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* order = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    int step;
    int kind = reading_order(n, m, u, v, order, &step);
    if (kind == 0) printf("IMPOSSIBLE\n");
    else if (kind == 2) printf("MANY %d\n", step);
    else {
        printf("UNIQUE\n");
        for (int i = 0; i < n; i++) printf("%d ", order[i]);
        printf("\n");
    }
    return 0;
}
