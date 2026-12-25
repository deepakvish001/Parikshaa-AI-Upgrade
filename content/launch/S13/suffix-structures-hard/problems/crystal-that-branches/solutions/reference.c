#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* The suffix automaton of all lines, built from the shortest lines to the longest. */
static int states = 1;
static int (*nxt)[26]; /* 0 means "no transition" */
static int *link_to, *len;

static int copy_of(int p, int q, int x) {
    int clone = states++;
    memcpy(nxt[clone], nxt[q], sizeof nxt[q]);
    link_to[clone] = link_to[q];
    len[clone] = len[p] + 1;
    link_to[q] = clone;
    while (p != -1 && nxt[p][x] == q) {
        nxt[p][x] = clone;
        p = link_to[p];
    }
    return clone;
}

/* The state whose longest string is the line of state last plus the letter x. */
static int extend(int last, int x) {
    int q = nxt[last][x];
    if (q) return len[q] == len[last] + 1 ? q : copy_of(last, q, x);
    int cur = states++, p = last;
    len[cur] = len[last] + 1;
    while (p != -1 && !nxt[p][x]) {
        nxt[p][x] = cur;
        p = link_to[p];
    }
    if (p != -1) {
        q = nxt[p][x];
        link_to[cur] = len[q] == len[p] + 1 ? q : copy_of(p, q, x);
    }
    return cur;
}

/* A sorted set of numbers below 2^18: a bit in level l + 1 says that a word of level l is not empty. */
static unsigned long long word[3][4096];

static void put_in(int x) {
    for (int l = 0; l < 3; l++, x >>= 6) word[l][x >> 6] |= 1ULL << (x & 63);
}

static void take_out(int x) {
    for (int l = 0; l < 3; l++, x >>= 6) {
        word[l][x >> 6] &= ~(1ULL << (x & 63));
        if (word[l][x >> 6]) return;
    }
}

static int before(int x) {
    for (int l = 0; l < 3; l++, x >>= 6) {
        unsigned long long bits = word[l][x >> 6] & ((1ULL << (x & 63)) - 1);
        if (!bits) continue;
        x = (x >> 6 << 6) + 63 - __builtin_clzll(bits);
        while (l--) x = (x << 6) + 63 - __builtin_clzll(word[l][x]);
        return x;
    }
    return -1;
}

static int after(int x) {
    for (int l = 0; l < 3; l++, x >>= 6) {
        unsigned long long bits = word[l][x >> 6] & (~0ULL << (x & 63) << 1);
        if (!bits) continue;
        x = (x >> 6 << 6) + __builtin_ctzll(bits);
        while (l--) x = (x << 6) + __builtin_ctzll(word[l][x]);
        return x;
    }
    return -1;
}

static int* table[20]; /* range minimum */

/* The longest common ending of the lines at the places a < b. */
static int common(int a, int b) {
    int k = 31 - __builtin_clz(b - a);
    int one = table[k][a + 1], two = table[k][b + 1 - (1 << k)];
    return one < two ? one : two;
}

/* parent[v] for v = 2..n, type[v] for v = 1..n. Writes the counts of the atoms into total[1..n]. */
void line_varieties(int n, const int* parent, const char* type, long long* total) {
    int cap = 2 * n + 2;
    nxt = calloc(cap, sizeof *nxt);
    link_to = calloc(cap, sizeof(int));
    len = calloc(cap, sizeof(int));
    link_to[0] = -1;
    int* first_kid = calloc(n + 1, sizeof(int));
    int* next_kid = calloc(n + 1, sizeof(int));
    for (int v = n; v > 1; v--) {
        next_kid[v] = first_kid[parent[v]];
        first_kid[parent[v]] = v;
    }
    int* state = calloc(n + 1, sizeof(int));
    int* depth = calloc(n + 1, sizeof(int));
    int* order = malloc(cap * sizeof(int));
    order[0] = 1;
    for (int i = 0, end = 1; i < n; i++) { /* layer by layer */
        int v = order[i];
        state[v] = extend(state[parent[v]], type[v] - 'a');
        depth[v] = depth[parent[v]] + 1;
        for (int w = first_kid[v]; w; w = next_kid[w]) order[end++] = w;
    }
    int* from = calloc(n + 2, sizeof(int));
    for (int x = 0; x < states; x++) from[len[x] + 1]++;
    for (int l = 1; l <= n + 1; l++) from[l] += from[l - 1];
    for (int x = 0; x < states; x++) order[from[len[x]]++] = x; /* the states by their length */
    int* weight = malloc(states * sizeof(int));
    int* place = calloc(states, sizeof(int));
    int* free_at = calloc(states, sizeof(int));
    table[0] = calloc(states, sizeof(int));
    for (int x = 0; x < states; x++) weight[x] = 1;
    for (int i = states - 1; i > 0; i--) weight[link_to[order[i]]] += weight[order[i]];
    free_at[0] = 1;
    for (int i = 1; i < states; i++) { /* preorder of the link tree */
        int x = order[i], p = link_to[x];
        place[x] = free_at[p];
        free_at[p] += weight[x];
        free_at[x] = place[x] + 1;
        table[0][place[x]] = len[p];
    }
    for (int k = 1; 1 << k <= states; k++) {
        int half = 1 << (k - 1), size = states - 2 * half + 1;
        table[k] = malloc(size * sizeof(int));
        for (int i = 0; i < size; i++) {
            int one = table[k - 1][i], two = table[k - 1][i + half];
            table[k][i] = one < two ? one : two;
        }
    }
    int* stack = order;
    int top = 1;
    stack[0] = 1;
    total[0] = 0;
    while (top) {
        int v = stack[--top];
        if (v < 0) {
            take_out(place[state[-v]]);
            continue;
        }
        int x = place[state[v]], old = 0, a = before(x), b = after(x);
        if (a >= 0) old = common(a, x);
        if (b >= 0 && common(x, b) > old) old = common(x, b);
        total[v] = total[parent[v]] + depth[v] - old;
        put_in(x);
        stack[top++] = -v;
        for (int w = first_kid[v]; w; w = next_kid[w]) stack[top++] = w;
    }
    for (int k = 0; k < 20; k++) free(table[k]);
    free(nxt);
    free(link_to);
    free(len);
    free(first_kid);
    free(next_kid);
    free(state);
    free(depth);
    free(order);
    free(from);
    free(weight);
    free(place);
    free(free_at);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* parent = calloc(n + 1, sizeof(int));
    for (int v = 2; v <= n; v++) {
        if (scanf("%d", &parent[v]) != 1) return 0;
    }
    char* type = calloc(n + 2, 1);
    if (scanf("%s", type + 1) != 1) return 0;
    long long* total = calloc(n + 1, sizeof(long long));
    line_varieties(n, parent, type, total);
    for (int v = 1; v <= n; v++) printf(v > 1 ? " %lld" : "%lld", total[v]);
    printf("\n");
    free(parent);
    free(type);
    free(total);
    return 0;
}
