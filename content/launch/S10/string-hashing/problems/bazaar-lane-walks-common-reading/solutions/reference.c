#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 2147483647LL
#define N 100005

typedef struct { int a, b, top, first, length; long long full; } Walk;
static const int* par;
static int depth[N], head[N], start[N], order_of[N], subtree[N], heavy[N], chain_length[N];
static long long up_hash[N], down_hash[N], power_of[N], ipower_of[N];

static int lift(int v, int d) {
    while (depth[head[v]] > d) v = par[head[v]];
    return order_of[start[head[v]] + d - depth[head[v]]];
}

static long long up_part(int a, int w) {
    return (up_hash[a] - up_hash[par[w]] + MOD) % MOD * ipower_of[depth[w]] % MOD;
}

static Walk split_walk(int a, int b) {
    int x = a, y = b;
    while (head[x] != head[y]) {
        if (depth[head[x]] > depth[head[y]]) x = par[head[x]];
        else y = par[head[y]];
    }
    int top = depth[x] < depth[y] ? x : y;
    int first = depth[a] - depth[top] + 1;
    Walk s = {a, b, top, first, first + depth[b] - depth[top], up_part(a, top)};
    return s;
}

static long long prefix_hash(const Walk* s, int m) {
    if (m <= s->first) return up_part(s->a, lift(s->a, depth[s->a] - m + 1));
    int k = m - s->first;
    int x = lift(s->b, depth[s->top] + k);
    long long tail = (down_hash[x] - down_hash[s->top] * power_of[k] % MOD + MOD) % MOD;
    return (s->full * power_of[k] + tail) % MOD;
}

/* parent[i] is the upper neighbour of corner i (parent[1] = 0). asks[i] is {a, b, c, d}. */
void common_reading(int n, const char* letters, const int* parent, int q, int asks[][4], int* answers) {
    par = parent;
    long long base = 1000003 + (long long)(time(NULL) % 1000003) * 97;
    long long inverse = 1, rest = base;
    for (long long e = MOD - 2; e; e >>= 1, rest = rest * rest % MOD)
        if (e & 1) inverse = inverse * rest % MOD;
    power_of[0] = ipower_of[0] = 1;
    for (int i = 1; i <= n; i++) {
        power_of[i] = power_of[i - 1] * base % MOD;
        ipower_of[i] = ipower_of[i - 1] * inverse % MOD;
    }
    for (int v = 1; v <= n; v++) {
        int p = parent[v], c = letters[v - 1] - 'a' + 1;
        depth[v] = p ? depth[p] + 1 : 0;
        up_hash[v] = (up_hash[p] + c * power_of[depth[v]]) % MOD;
        down_hash[v] = (down_hash[p] * base + c) % MOD;
        subtree[v] = 1;
    }
    for (int v = n; v > 1; v--) {
        int p = parent[v];
        subtree[p] += subtree[v];
        if (!heavy[p] || subtree[v] > subtree[heavy[p]]) heavy[p] = v;
    }
    for (int v = 1; v <= n; v++) {
        head[v] = v > 1 && heavy[parent[v]] == v ? head[parent[v]] : v;
        chain_length[head[v]]++;
    }
    int used = 0;
    for (int v = 1; v <= n; v++)
        if (head[v] == v) {
            start[v] = used;
            used += chain_length[v];
        }
    for (int v = 1; v <= n; v++) order_of[start[head[v]] + depth[v] - depth[head[v]]] = v;
    for (int i = 0; i < q; i++) {
        Walk one = split_walk(asks[i][0], asks[i][1]), two = split_walk(asks[i][2], asks[i][3]);
        int low = 0, high = one.length < two.length ? one.length : two.length;
        while (low < high) {
            int mid = (low + high + 1) / 2;
            if (prefix_hash(&one, mid) == prefix_hash(&two, mid)) low = mid;
            else high = mid - 1;
        }
        answers[i] = low;
    }
}

int main(void) {
    static char letters[N];
    static int parent[N], asks[N][4], answers[N];
    int n, q;
    if (scanf("%d %d %100000s", &n, &q, letters) != 3) return 0;
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 0; i < q; i++)
        for (int j = 0; j < 4; j++) scanf("%d", &asks[i][j]);
    common_reading(n, letters, parent, q, asks, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    return 0;
}
