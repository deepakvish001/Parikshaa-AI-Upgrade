#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* to[i] for i = 1..n. Writes the number of colliding pairs and returns the sum of their minutes. */
long long collision_sums(int n, const int* to, long long* pairs_out) {
    int* waiting = (int*)calloc(n + 1, sizeof(int));
    int* height = (int*)calloc(n + 1, sizeof(int));
    int* heavy = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n + 1, sizeof(int));
    int* first_child = (int*)calloc(n + 1, sizeof(int));
    int* next_child = (int*)calloc(n + 1, sizeof(int));
    int size = 0;
    for (int i = 1; i <= n; i++) waiting[to[i]]++;
    for (int i = 1; i <= n; i++)
        if (waiting[i] == 0) order[size++] = i;
    for (int head = 0; head < size; head++) {
        int v = order[head], w = to[v];
        next_child[v] = first_child[w];
        first_child[w] = v;
        if (heavy[w] == 0 || height[v] + 1 > height[w]) {
            height[w] = height[v] + 1;
            heavy[w] = v;
        }
        if (--waiting[w] == 0) order[size++] = w;
    }
    int* loop_len = (int*)calloc(n + 1, sizeof(int));
    int* place = (int*)calloc(n + 1, sizeof(int));
    int* base = (int*)calloc(n + 1, sizeof(int));
    int* loop_nodes = (int*)calloc(n + 1, sizeof(int));
    int classes = 0, loops = 0;
    for (int s = 1; s <= n; s++) {
        if (waiting[s] == 0 || loop_len[s] > 0) continue;
        int len = 1;
        for (int x = to[s]; x != s; x = to[x]) len++;
        int x = s;
        for (int i = 0; i < len; i++, x = to[x]) {
            loop_len[x] = len;
            place[x] = i;
            base[x] = classes;
            loop_nodes[loops++] = x;
        }
        classes += len;
    }
    int* depth = (int*)calloc(n + 1, sizeof(int));
    int* root = (int*)calloc(n + 1, sizeof(int));
    char* outside = (char*)calloc(n + 1, 1);
    for (int i = 0; i < loops; i++) root[loop_nodes[i]] = loop_nodes[i];
    for (int i = size - 1; i >= 0; i--) {
        int v = order[i];
        outside[v] = 1;
        depth[v] = depth[to[v]] + 1;
        root[v] = root[to[v]];
    }
    int* start = (int*)calloc(n + 2, sizeof(int));
    int* by_depth = (int*)calloc(n + 1, sizeof(int));
    for (int v = 1; v <= n; v++) start[depth[v] + 1]++;
    for (int d = 0; d <= n; d++) start[d + 1] += start[d];
    for (int v = 1; v <= n; v++) by_depth[start[depth[v]]++] = v;
    int* seen = (int*)calloc(n + 1, sizeof(int));
    long long pairs = 0;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int v = by_depth[i], r = root[v];
        int c = base[r] + ((place[r] - depth[v]) % loop_len[r] + loop_len[r]) % loop_len[r];
        pairs += seen[c];
        total += (long long)depth[v] * seen[c];
        seen[c]++;
    }
    int* tin = (int*)calloc(n + 1, sizeof(int));
    int* stack = (int*)calloc(n + 1, sizeof(int));
    int top = 0, timer = 0;
    for (int i = 0; i < loops; i++)
        for (int c = first_child[loop_nodes[i]]; c != 0; c = next_child[c])
            if (outside[c]) stack[top++] = c;
    while (top > 0) {
        int v = stack[--top];
        tin[v] = timer++;
        for (int c = first_child[v]; c != 0; c = next_child[c])
            if (c != heavy[v]) stack[top++] = c;
        if (heavy[v] != 0) stack[top++] = heavy[v];
    }
    int* count = (int*)calloc(timer + 1, sizeof(int));
    long long* same = (long long*)calloc(n + 1, sizeof(long long));
    for (int k = 0; k < size; k++) {
        int u = order[k], at = tin[u];
        count[at] = 1;
        for (int c = first_child[u]; c != 0; c = next_child[c]) {
            if (c == heavy[u]) continue;
            int other = tin[c];
            for (int i = 0; i <= height[c]; i++) {
                long long a = count[at + 1 + i], b = count[other + i];
                same[u] += a * b;
                count[at + 1 + i] = (int)(a + b);
            }
        }
        total -= same[u];
        same[to[u]] += same[u];
    }
    free(waiting); free(height); free(heavy); free(order); free(first_child); free(next_child);
    free(loop_len); free(place); free(base); free(loop_nodes); free(depth); free(root); free(outside);
    free(start); free(by_depth); free(seen); free(tin); free(stack); free(count); free(same);
    *pairs_out = pairs;
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* to = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &to[i]);
    long long pairs;
    long long total = collision_sums(n, to, &pairs);
    printf("%lld %lld\n", pairs, total);
    free(to);
    return 0;
}
