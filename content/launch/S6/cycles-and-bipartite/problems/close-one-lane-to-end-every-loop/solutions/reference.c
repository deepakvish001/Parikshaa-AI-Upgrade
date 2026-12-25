#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int acyclic_without(int n, const int* head, const int* next, const int* b, const int* indeg, int skip) {
    static int left[501], ready[501];
    int size = 0, done = 0;
    for (int v = 1; v <= n; v++) left[v] = indeg[v];
    if (skip) left[b[skip - 1]]--;
    for (int v = 1; v <= n; v++)
        if (!left[v]) ready[size++] = v;
    while (size > 0) {
        int u = ready[--size];
        done++;
        for (int e = head[u]; e >= 0; e = next[e])
            if (e != skip - 1 && --left[b[e]] == 0) ready[size++] = b[e];
    }
    return done == n;
}

/* Fills loop with the lane numbers of one loop and returns how many, 0 if there is none. */
static int find_loop(int n, const int* head, const int* next, const int* b, int* loop) {
    static int color[501], parent[501], into[501], at[501], stack[501];
    for (int v = 1; v <= n; v++) at[v] = head[v];
    for (int s = 1; s <= n; s++) {
        if (color[s]) continue;
        color[s] = 1;
        int top = 0;
        stack[top++] = s;
        while (top > 0) {
            int u = stack[top - 1];
            int e = at[u];
            if (e < 0) {
                color[u] = 2;
                top--;
                continue;
            }
            at[u] = next[e];
            int v = b[e];
            if (color[v] == 0) {
                color[v] = 1;
                parent[v] = u;
                into[v] = e + 1;
                stack[top++] = v;
            } else if (color[v] == 1) {
                int size = 0;
                loop[size++] = e + 1;
                for (; u != v; u = parent[u]) loop[size++] = into[u];
                return size;
            }
        }
    }
    return 0;
}

static int by_value(const void* x, const void* y) {
    return *(const int*)x - *(const int*)y;
}

/* lane i goes from a[i - 1] to b[i - 1]. */
int lane_to_close(int n, int m, const int* a, const int* b) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((m + 1) * sizeof(int));
    int* indeg = (int*)calloc(n + 1, sizeof(int));
    int loop[501];
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        next[i] = head[a[i]];
        head[a[i]] = i;
        indeg[b[i]]++;
    }
    int size = find_loop(n, head, next, b, loop);
    int answer = size ? -1 : 0;
    qsort(loop, size, sizeof(int), by_value);
    for (int i = 0; i < size && answer < 0; i++)
        if (acyclic_without(n, head, next, b, indeg, loop[i])) answer = loop[i];
    free(head); free(next); free(indeg);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%d\n", lane_to_close(n, m, a, b));
    free(a); free(b);
    return 0;
}
