#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int meet(const int* table, int levels, int n, const int* depth, int x, int y) {
    if (depth[x] < depth[y]) {
        int t = x;
        x = y;
        y = t;
    }
    int gap = depth[x] - depth[y];
    for (int j = 0; j < levels; j++) {
        if ((gap >> j) & 1) x = table[j * (n + 1) + x];
    }
    if (x == y) return x;
    for (int j = levels - 1; j >= 0; j--) {
        const int* row = table + j * (n + 1);
        if (row[x] != row[y]) {
            x = row[x];
            y = row[y];
        }
    }
    return table[x];
}

/* Cable i joins a[i] and b[i] on channel c[i]. Query i is (u[i], v[i]); write answers[i]. */
void fewest_changes(int n, const int* a, const int* b, const int* c, int q, const int* u, const int* v, int* answers) {
    int* head = (int*)malloc(sizeof(int) * (n + 1));
    int* next = (int*)malloc(sizeof(int) * 2 * n);
    int* to = (int*)malloc(sizeof(int) * 2 * n);
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < 2 * (n - 1); i++) {
        int from = i % 2 ? b[i / 2] : a[i / 2];
        to[i] = i % 2 ? a[i / 2] : b[i / 2];
        next[i] = head[from];
        head[from] = i;
    }
    int levels = 1;
    while ((1 << levels) <= n) levels++;
    int* table = (int*)malloc(sizeof(int) * levels * (n + 1));
    int* depth = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(sizeof(int) * n);
    int* count = (int*)calloc((size_t)(n + 1) * 41, sizeof(int));
    for (int i = 0; i <= n; i++) table[i] = 1;
    order[0] = 1;
    int size = 1;
    for (int i = 0; i < size; i++) {
        int room = order[i];
        for (int e = head[room]; e >= 0; e = next[e]) {
            int other = to[e];
            if (other == table[room]) continue;
            table[other] = room;
            depth[other] = depth[room] + 1;
            memcpy(count + other * 41, count + room * 41, sizeof(int) * 41);
            count[other * 41 + c[e / 2]]++;
            order[size++] = other;
        }
    }
    for (int j = 1; j < levels; j++) {
        int* prev = table + (j - 1) * (n + 1);
        for (int x = 0; x <= n; x++) table[j * (n + 1) + x] = prev[prev[x]];
    }
    for (int i = 0; i < q; i++) {
        int top = meet(table, levels, n, depth, u[i], v[i]);
        int length = depth[u[i]] + depth[v[i]] - 2 * depth[top];
        int best = 0;
        for (int k = 1; k <= 40; k++) {
            int here = count[u[i] * 41 + k] + count[v[i] * 41 + k] - 2 * count[top * 41 + k];
            if (here > best) best = here;
        }
        answers[i] = length - best;
    }
    free(head);
    free(next);
    free(to);
    free(table);
    free(depth);
    free(order);
    free(count);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* a = (int*)malloc(sizeof(int) * n);
    int* b = (int*)malloc(sizeof(int) * n);
    int* c = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n - 1; i++) scanf("%d %d %d", &a[i], &b[i], &c[i]);
    int* u = (int*)malloc(sizeof(int) * q);
    int* v = (int*)malloc(sizeof(int) * q);
    int* answers = (int*)malloc(sizeof(int) * q);
    for (int i = 0; i < q; i++) scanf("%d %d", &u[i], &v[i]);
    fewest_changes(n, a, b, c, q, u, v, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    free(a);
    free(b);
    free(c);
    free(u);
    free(v);
    free(answers);
    return 0;
}
