#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up[16][40001];
static int depth[40001];
static long long root[40001];

static long long dist(int u, int v) {
    int a = u, b = v;
    if (depth[a] < depth[b]) {
        a = v;
        b = u;
    }
    for (int j = 0; j < 16; j++)
        if ((depth[a] - depth[b]) >> j & 1) a = up[j][a];
    if (a != b) {
        for (int j = 15; j >= 0; j--)
            if (up[j][a] != up[j][b]) {
                a = up[j][a];
                b = up[j][b];
            }
        a = up[0][a];
    }
    return root[u] + root[v] - 2 * root[a];
}

/* Call c has the users users[start[c]] .. users[start[c + 1] - 1]. Writes host[c] and delay[c]. */
void relay_spots(int n, const int* parent, const int* weight, int q, const int* start, const int* users, int* host, long long* delay) {
    for (int i = 0; i <= n; i++) up[0][i] = 1;
    for (int i = 2; i <= n; i++) {
        up[0][i] = parent[i];
        root[i] = root[parent[i]] + weight[i];
        depth[i] = depth[parent[i]] + 1;
    }
    for (int j = 1; j < 16; j++)
        for (int v = 0; v <= n; v++) up[j][v] = up[j - 1][up[j - 1][v]];
    for (int c = 0; c < q; c++) {
        int first = users[start[c]], a = first;
        long long far = 0;
        for (int i = start[c]; i < start[c + 1]; i++) {
            long long d = dist(first, users[i]);
            if (d > far) {
                far = d;
                a = users[i];
            }
        }
        int b = a;
        long long total = 0;
        for (int i = start[c]; i < start[c + 1]; i++) {
            long long d = dist(a, users[i]);
            if (d > total) {
                total = d;
                b = users[i];
            }
        }
        if (root[a] < root[b]) {
            int t = a;
            a = b;
            b = t;
        }
        int x = a;
        for (int j = 15; j >= 0; j--)
            if (2 * (root[a] - root[up[j][x]]) <= total) x = up[j][x];
        long long part = root[a] - root[x];
        host[c] = x;
        delay[c] = part > total - part ? part : total - part;
        int above = up[0][x];
        part = root[a] - root[above];
        long long other = part > total - part ? part : total - part;
        if (other <= delay[c]) {
            host[c] = above;
            delay[c] = other;
        }
    }
}

int main(void) {
    int n, q;
    if (scanf("%d", &n) != 1) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* weight = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d %d", &parent[i], &weight[i]);
    scanf("%d", &q);
    int* start = (int*)calloc(q + 1, sizeof(int));
    int* users = (int*)malloc(30000 * sizeof(int));
    for (int c = 0; c < q; c++) {
        int k;
        scanf("%d", &k);
        start[c + 1] = start[c] + k;
        for (int i = start[c]; i < start[c + 1]; i++) scanf("%d", &users[i]);
    }
    int* host = (int*)malloc(q * sizeof(int));
    long long* delay = (long long*)malloc(q * sizeof(long long));
    relay_spots(n, parent, weight, q, start, users, host, delay);
    for (int c = 0; c < q; c++) printf("%d %lld\n", host[c], delay[c]);
    return 0;
}
