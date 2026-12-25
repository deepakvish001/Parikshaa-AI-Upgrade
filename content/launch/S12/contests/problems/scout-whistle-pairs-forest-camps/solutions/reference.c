#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long reach, d;
} Member;

static int by_reach(const void* a, const void* b) {
    long long x = ((const Member*)a)->reach, y = ((const Member*)b)->reach;
    return (x < y) - (x > y);
}

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

static long long paired(const Member* from, int k) {
    Member* group = (Member*)malloc(k * sizeof(Member));
    long long* keys = (long long*)malloc(k * sizeof(long long));
    int* tree = (int*)calloc(k + 1, sizeof(int));
    for (int i = 0; i < k; i++) {
        group[i] = from[i];
        keys[i] = from[i].d;
    }
    qsort(group, k, sizeof(Member), by_reach);
    qsort(keys, k, sizeof(long long), by_value);
    long long total = 0;
    for (int g = 0; g < k; g++) {
        long long want = group[g].reach - group[g].d;
        int lo = 0, hi = k;
        while (lo < hi) {
            int m = (lo + hi) / 2;
            if (keys[m] <= want) lo = m + 1;
            else hi = m;
        }
        for (int i = lo; i > 0; i -= i & -i) total += tree[i];
        lo = 0;
        hi = k;
        while (lo < hi) {
            int m = (lo + hi) / 2;
            if (keys[m] < group[g].d) lo = m + 1;
            else hi = m;
        }
        for (int i = lo + 1; i <= k; i += i & -i) tree[i]++;
    }
    free(group);
    free(keys);
    free(tree);
    return total;
}

long long count_pairs(int n, const long long* r, int (*edges)[3]) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc(2 * n * sizeof(int));
    int* to = (int*)malloc(2 * n * sizeof(int));
    int* len = (int*)malloc(2 * n * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    int m = 0;
    for (int k = 0; k < n - 1; k++) {
        for (int s = 0; s < 2; s++) {
            to[m] = edges[k][1 - s];
            len[m] = edges[k][2];
            next[m] = head[edges[k][s]];
            head[edges[k][s]] = m++;
        }
    }
    char* gone = (char*)calloc(n + 1, 1);
    int* size = (int*)calloc(n + 1, sizeof(int));
    int* up = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n + 1, sizeof(int));
    int* roots = (int*)calloc(n + 1, sizeof(int));
    int* stack = (int*)calloc(n + 1, sizeof(int));
    int* back = (int*)calloc(n + 1, sizeof(int));
    int* depth = (int*)calloc(n + 1, sizeof(int));
    Member* all = (Member*)malloc((n + 1) * sizeof(Member));
    int top = 0;
    roots[top++] = 1;
    long long answer = 0;
    while (top > 0) {
        int root = roots[--top];
        int count = 1;
        order[0] = root;
        up[root] = 0;
        for (int h = 0; h < count; h++) {
            int at = order[h];
            for (int e = head[at]; e >= 0; e = next[e])
                if (to[e] != up[at] && !gone[to[e]]) {
                    up[to[e]] = at;
                    order[count++] = to[e];
                }
        }
        for (int i = 0; i < count; i++) size[order[i]] = 1;
        for (int i = count - 1; i > 0; i--) size[up[order[i]]] += size[order[i]];
        int middle = root;
        for (int i = count - 1; i >= 0; i--)
            if (size[order[i]] * 2 >= count) {
                middle = order[i];
                break;
            }
        gone[middle] = 1;
        all[0].reach = r[middle];
        all[0].d = 0;
        int filled = 1;
        for (int e = head[middle]; e >= 0; e = next[e]) {
            int first = to[e];
            if (gone[first]) continue;
            int start = filled, s = 0;
            stack[s] = first;
            back[s] = middle;
            depth[s++] = len[e];
            while (s > 0) {
                int at = stack[--s], from = back[s], d = depth[s];
                all[filled].reach = r[at];
                all[filled++].d = d;
                for (int f = head[at]; f >= 0; f = next[f])
                    if (to[f] != from && !gone[to[f]]) {
                        stack[s] = to[f];
                        back[s] = at;
                        depth[s++] = d + len[f];
                    }
            }
            answer -= paired(all + start, filled - start);
            roots[top++] = first;
        }
        answer += paired(all, filled);
    }
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* r = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) scanf("%lld", &r[i]);
    int (*edges)[3] = malloc((n + 1) * sizeof(*edges));
    for (int i = 0; i < n - 1; i++) scanf("%d %d %d", &edges[i][0], &edges[i][1], &edges[i][2]);
    printf("%lld\n", count_pairs(n, r, edges));
    return 0;
}
