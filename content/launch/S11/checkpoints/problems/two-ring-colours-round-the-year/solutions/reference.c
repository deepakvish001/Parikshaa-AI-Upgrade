#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_day(const void* x, const void* y) {
    const int* p = (const int*)x;
    const int* q = (const int*)y;
    if (p[0] != q[0]) return p[0] < q[0] ? -1 : 1;
    return (p[1] > q[1]) - (p[1] < q[1]);
}

static int find_root(int* parent, int* flip, int x, int* parity) {
    *parity = 0;
    while (parent[x] != x) {
        if (parent[parent[x]] != parent[x]) {
            flip[x] ^= flip[parent[x]];
            parent[x] = parent[parent[x]];
        }
        *parity ^= flip[x];
        x = parent[x];
    }
    return x;
}
/* Bird i stays from a[i] to b[i] (over the new year if b[i] < a[i]). Return the ways modulo 1000000007. */
int count_ringings(int n, int D, const int* a, const int* b) {
    int (*pieces)[3] = malloc(2 * n * sizeof(*pieces));
    int* parent = malloc(n * sizeof(int));
    int* flip = calloc(n, sizeof(int));
    int m = 0;
    for (int i = 0; i < n; i++) {
        parent[i] = i;
        if (a[i] <= b[i]) {
            pieces[m][0] = a[i];
            pieces[m][1] = b[i];
            pieces[m++][2] = i;
        } else {
            pieces[m][0] = a[i];
            pieces[m][1] = D;
            pieces[m++][2] = i;
            pieces[m][0] = 1;
            pieces[m][1] = b[i];
            pieces[m++][2] = i;
        }
    }
    qsort(pieces, m, sizeof(*pieces), by_day);
    int groups = n, held = 0, ok = 1;
    int end_of[3], bird_of[3];
    for (int k = 0; k < m && ok; k++) {
        int start = pieces[k][0], bird = pieces[k][2], left = 0;
        for (int j = 0; j < held; j++) {
            if (end_of[j] >= start) {
                end_of[left] = end_of[j];
                bird_of[left++] = bird_of[j];
            }
        }
        held = left;
        if (held >= 2) {
            ok = 0;
            break;
        }
        if (held) {
            int pu, pv;
            int u = find_root(parent, flip, bird, &pu);
            int v = find_root(parent, flip, bird_of[0], &pv);
            if (u != v) {
                parent[u] = v;
                flip[u] = pu ^ pv ^ 1;
                groups--;
            } else if (pu == pv) {
                ok = 0;
            }
        }
        end_of[held] = pieces[k][1];
        bird_of[held++] = bird;
    }
    long long ways = ok;
    for (int i = 0; i < groups; i++) ways = ways * 2 % 1000000007;
    free(pieces);
    free(parent);
    free(flip);
    return (int)ways;
}

int main(void) {
    int n, D;
    if (scanf("%d %d", &n, &D) != 2) return 0;
    int* a = malloc(n * sizeof(int));
    int* b = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%d\n", count_ringings(n, D, a, b));
    free(a);
    free(b);
    return 0;
}
