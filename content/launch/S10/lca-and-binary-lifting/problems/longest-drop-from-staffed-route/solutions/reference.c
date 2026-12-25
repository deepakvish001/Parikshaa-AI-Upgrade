#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define LOG 15
static int jump[LOG][30001];
static long long most[LOG][30001];

static int climb(int x, int steps, long long* best) {
    for (int k = 0; k < LOG; k++) {
        if (steps >> k & 1) {
            if (most[k][x] > *best) *best = most[k][x];
            x = jump[k][x];
        }
    }
    return x;
}

static long long larger(long long x, long long y) { return x > y ? x : y; }

/* parent[i], length[i] belong to the line above pole i (i = 2..n). Write one number per plan into answer. */
void longest_reach(int n, const int* parent, const int* length, int q, const int* a, const int* b, long long* answer) {
    long long* first = (long long*)calloc(n + 1, sizeof(long long));
    long long* second = (long long*)calloc(n + 1, sizeof(long long));
    long long* third = (long long*)calloc(n + 1, sizeof(long long));
    long long* above = (long long*)calloc(n + 1, sizeof(long long));
    int* firstChild = (int*)calloc(n + 1, sizeof(int));
    int* secondChild = (int*)calloc(n + 1, sizeof(int));
    int* depth = (int*)calloc(n + 1, sizeof(int));
    for (int v = n; v >= 2; v--) {
        int p = parent[v];
        long long reach = first[v] + length[v];
        if (reach > first[p]) {
            third[p] = second[p]; second[p] = first[p]; secondChild[p] = firstChild[p];
            first[p] = reach; firstChild[p] = v;
        } else if (reach > second[p]) {
            third[p] = second[p]; second[p] = reach; secondChild[p] = v;
        } else if (reach > third[p]) {
            third[p] = reach;
        }
    }
    jump[0][1] = 1;
    for (int v = 2; v <= n; v++) {
        int p = parent[v];
        depth[v] = depth[p] + 1;
        jump[0][v] = p;
        most[0][v] = firstChild[p] == v ? second[p] : first[p];
        above[v] = length[v] + larger(above[p], most[0][v]);
    }
    for (int k = 1; k < LOG; k++) {
        for (int v = 1; v <= n; v++) {
            int mid = jump[k - 1][v];
            jump[k][v] = jump[k - 1][mid];
            most[k][v] = larger(most[k - 1][v], most[k - 1][mid]);
        }
    }
    for (int i = 0; i < q; i++) {
        int x = a[i], y = b[i];
        if (depth[x] < depth[y]) {
            x = b[i];
            y = a[i];
        }
        long long unused = 0;
        int u = climb(x, depth[x] - depth[y], &unused), w = y;
        if (u != w) {
            for (int k = LOG - 1; k >= 0; k--) {
                if (jump[k][u] != jump[k][w]) {
                    u = jump[k][u];
                    w = jump[k][w];
                }
            }
            u = jump[0][u];
        }
        int top = u;
        long long best = above[top];
        int usedX = -1, usedY = -1;
        if (x != top) {
            best = larger(best, first[x]);
            usedX = climb(x, depth[x] - depth[top] - 1, &best);
        }
        if (y != top) {
            best = larger(best, first[y]);
            usedY = climb(y, depth[y] - depth[top] - 1, &best);
        }
        if (firstChild[top] != usedX && firstChild[top] != usedY) best = larger(best, first[top]);
        else if (secondChild[top] != usedX && secondChild[top] != usedY) best = larger(best, second[top]);
        else best = larger(best, third[top]);
        answer[i] = best;
    }
    free(first); free(second); free(third); free(above);
    free(firstChild); free(secondChild); free(depth);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* length = (int*)calloc(n + 1, sizeof(int));
    int* a = (int*)calloc(q, sizeof(int));
    int* b = (int*)calloc(q, sizeof(int));
    long long* answer = (long long*)calloc(q, sizeof(long long));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &length[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &a[i], &b[i]);
    longest_reach(n, parent, length, q, a, b, answer);
    for (int i = 0; i < q; i++) printf("%lld\n", answer[i]);
    free(parent); free(length); free(a); free(b); free(answer);
    return 0;
}
