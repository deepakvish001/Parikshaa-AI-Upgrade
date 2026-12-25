#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *up, *jump_to, *depth, *root;
static int *lead, *size_of, *top, *first, *joined; /* groups of forest tracks; the track above v is called v */

static int* numbers(int n, int value) {
    int* a = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) a[i] = value;
    return a;
}

static int climb(int a, int goal) {
    while (depth[a] > goal) a = depth[jump_to[a]] >= goal ? jump_to[a] : up[a];
    return a;
}

static int meet(int a, int b) {
    int low = depth[a] < depth[b] ? depth[a] : depth[b];
    a = climb(a, low);
    b = climb(b, low);
    while (a != b) {
        int far = jump_to[a] != jump_to[b];
        a = far ? jump_to[a] : up[a];
        b = far ? jump_to[b] : up[b];
    }
    return a;
}

static int merge(int a, int b, int day) {
    if (size_of[a] < size_of[b]) {
        int t = a;
        a = b;
        b = t;
    }
    if (size_of[a] == 1) first[a] = day;
    if (size_of[b] == 1) first[b] = day;
    lead[b] = a;
    joined[b] = day;
    size_of[a] += size_of[b];
    if (depth[top[b]] < depth[top[a]]) top[a] = top[b];
    return a;
}

/* Track i joins u[i] and v[i] on day i + 1; question i is a[i], b[i]. Writes the answers into answer. */
void first_backup_days(int n, int m, const int* u, const int* v, int q, const int* a, const int* b, int* answer) {
    int never = m + 1;
    int *boss = numbers(n, 0), *extra = numbers(m, 0), *start = numbers(n + 1, 0);
    for (int i = 0; i <= n; i++) boss[i] = i;
    for (int i = 0; i < m; i++) {
        int x = u[i], y = v[i];
        while (boss[x] != x) x = boss[x] = boss[boss[x]];
        while (boss[y] != y) y = boss[y] = boss[boss[y]];
        extra[i] = x == y;
        if (extra[i]) continue;
        boss[x] = y;
        start[u[i]]++;
        start[v[i]]++;
    }
    for (int x = 1; x <= n + 1; x++) start[x] += start[x - 1];
    int* near = numbers(2 * n, 0);
    for (int i = 0; i < m; i++) {
        if (extra[i]) continue;
        near[--start[u[i]]] = v[i];
        near[--start[v[i]]] = u[i];
    }
    up = numbers(n, 0);
    jump_to = numbers(n, 0);
    depth = numbers(n, 0);
    root = numbers(n, 0);
    int* order = numbers(n, 0);
    for (int s = 1; s <= n; s++) {
        if (root[s]) continue;
        root[s] = up[s] = jump_to[s] = s;
        int seen = 1;
        order[0] = s;
        for (int i = 0; i < seen; i++) {
            int x = order[i], j = jump_to[x];
            int far = depth[x] - depth[j] == depth[j] - depth[jump_to[j]] ? jump_to[j] : x;
            for (int k = start[x]; k < start[x + 1]; k++) {
                int y = near[k];
                if (y == up[x]) continue;
                up[y] = x;
                jump_to[y] = far;
                depth[y] = depth[x] + 1;
                root[y] = s;
                order[seen++] = y;
            }
        }
    }
    lead = numbers(n, 0);
    size_of = numbers(n, 1);
    top = numbers(n, 0);
    first = numbers(n, never);
    joined = numbers(n, never);
    for (int x = 1; x <= n; x++) {
        lead[x] = x;
        top[x] = up[x];
    }
    for (int i = 0; i < m; i++) {
        if (!extra[i]) continue;
        int goal = depth[meet(u[i], v[i])], whole = 0;
        for (int side = 0; side < 2; side++) {
            int s = side ? v[i] : u[i];
            while (depth[s] > goal) {
                int c = s;
                while (lead[c] != c) c = lead[c];
                s = top[c];
                if (whole != c) whole = whole ? merge(whole, c, i + 1) : c;
            }
        }
    }
    for (int i = 0; i < q; i++) {
        answer[i] = -1;
        if (root[a[i]] != root[b[i]]) continue;
        int p = meet(a[i], b[i]);
        int x = a[i] != p ? a[i] : climb(b[i], depth[p] + 1);
        int y = b[i] != p ? b[i] : climb(a[i], depth[p] + 1);
        int day = x == y ? first[x] : 0;
        while (x != y && day < never) {
            if (joined[x] > joined[y]) {
                int t = x;
                x = y;
                y = t;
            }
            day = joined[x];
            x = lead[x];
        }
        if (day < never) answer[i] = day;
    }
    int* used[] = {boss, extra, start, near, up, jump_to, depth, root, order, lead, size_of, top, first, joined};
    for (int i = 0; i < 14; i++) free(used[i]);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* x = (int*)malloc((m + q) * sizeof(int));
    int* y = (int*)malloc((m + q) * sizeof(int));
    int* answer = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < m + q; i++) scanf("%d %d", &x[i], &y[i]);
    first_backup_days(n, m, x, y, q, x + m, y + m, answer);
    for (int i = 0; i < q; i++) printf("%d\n", answer[i]);
    free(x);
    free(y);
    free(answer);
    return 0;
}
