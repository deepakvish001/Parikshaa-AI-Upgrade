#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int child[1100000][2];
static int cnt[1100000];
static int used = 1;

static void change(int x, int delta) {
    int node = 0;
    for (int bit = 19; bit >= 0; bit--) {
        int side = x >> bit & 1;
        if (!child[node][side]) child[node][side] = used++;
        node = child[node][side];
        cnt[node] += delta;
    }
}

static int query(int x) {
    int node = 0, result = 0;
    for (int bit = 19; bit >= 0; bit--) {
        int side = x >> bit & 1;
        int want = child[node][!side];
        if (want && cnt[want]) { node = want; result |= 1 << bit; }
        else node = child[node][side];
    }
    return result;
}
/* parent[i], mask[i] are for towers 2..n. Writes the answer of tower i into answer[i - 2]. */
void best_stretch(int n, int L, const int* parent, const int* mask, int* answer) {
    int* first = (int*)calloc(n + 1, sizeof(int));
    int* nxt = (int*)calloc(n + 1, sizeof(int));
    int* value = (int*)calloc(n + 1, sizeof(int));
    int* path = (int*)malloc(n * sizeof(int));
    int* todo = (int*)malloc((2 * n + 2) * sizeof(int));
    for (int i = n; i >= 2; i--) { nxt[i] = first[parent[i]]; first[parent[i]] = i; }
    for (int i = 2; i <= n; i++) value[i] = value[parent[i]] ^ mask[i];
    int size = 0, top = 0;
    todo[top++] = 1;
    while (top > 0) {
        int code = todo[--top];
        int leaving = code < 0;
        int v = abs(code);
        int d = leaving ? size - 1 : size;
        int old = d - L - 1;
        if (leaving) {
            size--;
            if (d > 0) change(value[path[d - 1]], -1);
            if (old >= 0) change(value[path[old]], 1);
            continue;
        }
        if (d > 0) change(value[path[d - 1]], 1);
        if (old >= 0) change(value[path[old]], -1);
        if (d > 0) answer[v - 2] = query(value[v]);
        path[size++] = v;
        todo[top++] = -v;
        for (int c = first[v]; c; c = nxt[c]) todo[top++] = c;
    }
    free(first); free(nxt); free(value); free(path); free(todo);
}

int main(void) {
    int n, L;
    if (scanf("%d %d", &n, &L) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* mask = (int*)calloc(n + 1, sizeof(int));
    int* answer = (int*)malloc(n * sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d %d", &parent[i], &mask[i]);
    best_stretch(n, L, parent, mask, answer);
    for (int i = 0; i < n - 1; i++) printf("%d ", answer[i]);
    printf("\n");
    free(parent); free(mask); free(answer);
    return 0;
}
