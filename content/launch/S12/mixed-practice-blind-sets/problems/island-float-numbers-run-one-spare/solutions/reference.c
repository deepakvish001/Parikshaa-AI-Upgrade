#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int* values;
static int* other;
static char* present;
static int m, best;

static void add(int i) {
    if (present[i]) return;
    present[i] = 1;
    int left = i, right = i;
    if (i > 0 && present[i - 1] && values[i - 1] == values[i] - 1) left = other[i - 1];
    if (i + 1 < m && present[i + 1] && values[i + 1] == values[i] + 1) right = other[i + 1];
    other[left] = right;
    other[right] = left;
    int found = values[right] - values[left] + 2;
    int up = right + 1, down = left - 1;
    if (up < m && values[up] == values[right] + 1) up++;
    if (down >= 0 && values[down] == values[left] - 1) down--;
    if (up < m && present[up] && values[up] == values[right] + 2)
        found = values[other[up]] - values[left] + 1;
    if (down >= 0 && present[down] && values[down] == values[left] - 2) {
        int with_left = values[right] - values[other[down]] + 1;
        if (with_left > found) found = with_left;
    }
    if (found > best) best = found;
}

static int by_value(const void* x, const void* y) {
    int p = *(const int*)x, q = *(const int*)y;
    return (p > q) - (p < q);
}

/* a[i] and parent[i] are for island i, 1-indexed. Writes the answer of island i to answer[i]. */
void longest_runs(int n, const int* a, const int* parent, int* answer) {
    values = (int*)malloc(n * sizeof(int));
    memcpy(values, a + 1, n * sizeof(int));
    qsort(values, n, sizeof(int), by_value);
    m = 0;
    for (int i = 0; i < n; i++)
        if (m == 0 || values[m - 1] != values[i]) values[m++] = values[i];
    other = (int*)calloc(m, sizeof(int));
    present = (char*)calloc(m, 1);
    best = 0;
    int* size = (int*)calloc(n + 1, sizeof(int));
    int* heavy = (int*)calloc(n + 1, sizeof(int));
    int* enter = (int*)calloc(n + 1, sizeof(int));
    int* free_at = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n, sizeof(int));
    int* id = (int*)calloc(n + 1, sizeof(int));
    int* first = (int*)calloc(n + 1, sizeof(int));
    int* next = (int*)calloc(n + 1, sizeof(int));
    int* stack = (int*)calloc(2 * n + 2, sizeof(int));
    for (int v = 1; v <= n; v++) {
        int* hit = (int*)bsearch(&a[v], values, m, sizeof(int), by_value);
        id[v] = (int)(hit - values);
        size[v] = 1;
    }
    for (int v = n; v > 1; v--) {
        int p = parent[v];
        size[p] += size[v];
        if (heavy[p] == 0 || size[v] > size[heavy[p]]) heavy[p] = v;
        next[v] = first[p];
        first[p] = v;
    }
    free_at[1] = 1;
    order[0] = 1;
    for (int v = 2; v <= n; v++) {
        int p = parent[v];
        enter[v] = free_at[p];
        free_at[p] += size[v];
        free_at[v] = enter[v] + 1;
        order[enter[v]] = v;
    }
    int top = 0;
    stack[top++] = 3;
    while (top > 0) {
        int code = stack[--top];
        if (code > 0) {
            int v = code >> 1, big = heavy[v];
            stack[top++] = -code;
            if (big != 0) stack[top++] = big * 2 + 1;
            for (int child = first[v]; child != 0; child = next[child])
                if (child != big) stack[top++] = child * 2;
            continue;
        }
        code = -code;
        int v = code >> 1, keep = code & 1;
        int start = enter[v], stop = start + size[v], from = start, to = start;
        if (heavy[v] != 0) { from = enter[heavy[v]]; to = from + size[heavy[v]]; }
        for (int at = start; at < from; at++) add(id[order[at]]);
        for (int at = to; at < stop; at++) add(id[order[at]]);
        answer[v] = best;
        if (keep == 0) {
            for (int at = start; at < stop; at++) present[id[order[at]]] = 0;
            best = 0;
        }
    }
    free(values); free(other); free(present); free(size); free(heavy); free(enter);
    free(free_at); free(order); free(id); free(first); free(next); free(stack);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* answer = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) if (scanf("%d", &a[i]) != 1) return 0;
    for (int i = 2; i <= n; i++) if (scanf("%d", &parent[i]) != 1) return 0;
    longest_runs(n, a, parent, answer);
    for (int i = 1; i <= n; i++) printf("%d ", answer[i]);
    printf("\n");
    free(a); free(parent); free(answer);
    return 0;
}
