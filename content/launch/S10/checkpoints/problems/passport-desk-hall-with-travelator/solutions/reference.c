#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* p[i], c[i] belong to hall i + 1. Corridor j joins u[j] and v[j] (numbered from 1) and takes w[j].
   Returns the smallest total and writes the desk's hall. */
long long best_desk(int n, const int* p, const long long* c, const int* u, const int* v, const int* w, int* hall) {
    int* head = (int*)malloc(n * sizeof(int));
    int* nxt = (int*)malloc(2 * n * sizeof(int));
    int* to = (int*)malloc(2 * n * sizeof(int));
    int* wt = (int*)malloc(2 * n * sizeof(int));
    int size = 0;
    for (int i = 0; i < n; i++) head[i] = -1;
    for (int j = 0; j < n - 1; j++) {
        int a = u[j] - 1, b = v[j] - 1;
        to[size] = b; wt[size] = w[j]; nxt[size] = head[a]; head[a] = size++;
        to[size] = a; wt[size] = w[j]; nxt[size] = head[b]; head[b] = size++;
    }
    int* parent = (int*)calloc(n, sizeof(int));
    int* length = (int*)calloc(n, sizeof(int));
    int* order = (int*)calloc(n, sizeof(int));
    parent[0] = -1;
    int filled = 1;
    for (int i = 0; i < filled; i++) {
        int x = order[i];
        for (int k = head[x]; k >= 0; k = nxt[k]) {
            if (to[k] != parent[x]) {
                parent[to[k]] = x;
                length[to[k]] = wt[k];
                order[filled++] = to[k];
            }
        }
    }
    long long people = 0;
    long long* sub = (long long*)calloc(n, sizeof(long long));
    long long* down = (long long*)calloc(n, sizeof(long long));
    long long* depth = (long long*)calloc(n, sizeof(long long));
    long long* walk = (long long*)calloc(n, sizeof(long long));
    long long* up = (long long*)calloc(n, sizeof(long long));
    for (int i = 0; i < n; i++) {
        sub[i] = p[i];
        people += p[i];
    }
    for (int i = 1; i < n; i++) {
        int x = order[i];
        depth[x] = depth[parent[x]] + length[x];
        walk[0] += p[x] * depth[x];
    }
    for (int i = n - 1; i > 0; i--) {
        int x = order[i], above = parent[x];
        sub[above] += sub[x];
        long long value = length[x] * sub[x];
        if (down[x] > value) value = down[x];
        if (value > down[above]) down[above] = value;
    }
    for (int i = 0; i < n; i++) {
        int x = order[i];
        long long first = 0, second = 0;
        for (int k = head[x]; k >= 0; k = nxt[k]) {
            if (to[k] == parent[x]) continue;
            long long value = wt[k] * sub[to[k]];
            if (down[to[k]] > value) value = down[to[k]];
            if (value > first) {
                second = first;
                first = value;
            } else if (value > second) second = value;
        }
        for (int k = head[x]; k >= 0; k = nxt[k]) {
            int t = to[k];
            if (t == parent[x]) continue;
            long long value = wt[k] * sub[t];
            if (down[t] > value) value = down[t];
            long long best = value == first ? second : first;
            if (up[x] > best) best = up[x];
            long long edge = wt[k] * (people - sub[t]);
            if (edge > best) best = edge;
            up[t] = best;
            walk[t] = walk[x] + wt[k] * (people - 2 * sub[t]);
        }
    }
    long long answer = 0;
    *hall = 0;
    for (int i = 0; i < n; i++) {
        long long total = c[i] + walk[i] - (down[i] > up[i] ? down[i] : up[i]);
        if (*hall == 0 || total < answer) {
            answer = total;
            *hall = i + 1;
        }
    }
    free(head); free(nxt); free(to); free(wt);
    free(parent); free(length); free(order);
    free(sub); free(down); free(depth); free(walk); free(up);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* p = (int*)malloc(n * sizeof(int));
    long long* c = (long long*)malloc(n * sizeof(long long));
    int* u = (int*)malloc(n * sizeof(int));
    int* v = (int*)malloc(n * sizeof(int));
    int* w = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &c[i]);
    for (int j = 0; j < n - 1; j++) scanf("%d %d %d", &u[j], &v[j], &w[j]);
    int hall;
    long long total = best_desk(n, p, c, u, v, w, &hall);
    printf("%lld %d\n", total, hall);
    free(p); free(c); free(u); free(v); free(w);
    return 0;
}
