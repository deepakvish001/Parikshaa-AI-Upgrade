#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define LOW (-(1LL << 60))
static long long best[120005][3], gain[120005][3];
static int to[120005][3], waiting[120005];

static long long larger(long long a, long long b) { return a > b ? a : b; }

static void pull(int node) {
    for (int k = 0; k < 3; k++) best[node][k] = larger(best[2 * node][k], best[2 * node + 1][k]);
}

static void build(int node, int lo, int hi, const int* temp, const int* fan) {
    for (int k = 0; k < 3; k++) {
        to[node][k] = k;
        gain[node][k] = 0;
    }
    waiting[node] = 0;
    if (lo == hi) {
        for (int k = 0; k < 3; k++) best[node][k] = LOW;
        best[node][fan[lo - 1]] = temp[lo - 1];
        return;
    }
    int mid = (lo + hi) / 2;
    build(2 * node, lo, mid, temp, fan);
    build(2 * node + 1, mid + 1, hi, temp, fan);
    pull(node);
}

static void apply(int node, const int* move_to, const long long* move_add) {
    long long now[3] = {LOW, LOW, LOW};
    for (int k = 0; k < 3; k++) now[move_to[k]] = larger(now[move_to[k]], best[node][k] + move_add[k]);
    for (int k = 0; k < 3; k++) best[node][k] = now[k];
    for (int k = 0; k < 3; k++) {
        gain[node][k] += move_add[to[node][k]];
        to[node][k] = move_to[to[node][k]];
    }
    waiting[node] = 1;
}

static void push(int node) {
    if (waiting[node]) {
        apply(2 * node, to[node], gain[node]);
        apply(2 * node + 1, to[node], gain[node]);
        for (int k = 0; k < 3; k++) {
            to[node][k] = k;
            gain[node][k] = 0;
        }
        waiting[node] = 0;
    }
}

static void update(int node, int lo, int hi, int l, int r, const int* move_to, const long long* move_add) {
    if (l <= lo && hi <= r) {
        apply(node, move_to, move_add);
        return;
    }
    push(node);
    int mid = (lo + hi) / 2;
    if (l <= mid) update(2 * node, lo, mid, l, r, move_to, move_add);
    if (r > mid) update(2 * node + 1, mid + 1, hi, l, r, move_to, move_add);
    pull(node);
}

static long long ask(int node, int lo, int hi, int l, int r) {
    if (l <= lo && hi <= r) return larger(best[node][0], larger(best[node][1], best[node][2]));
    push(node);
    int mid = (lo + hi) / 2;
    long long got = LOW;
    if (l <= mid) got = ask(2 * node, lo, mid, l, r);
    if (r > mid) got = larger(got, ask(2 * node + 1, mid + 1, hi, l, r));
    return got;
}
/* ops[i] is {type, l, r, x}. Writes the answers of the type 3 operations and returns how many. */
int hottest(int n, const int* rate, const int* temp, const int* fan, int q, int (*ops)[4], long long* answers) {
    build(1, 1, n, temp, fan);
    int count = 0;
    for (int i = 0; i < q; i++) {
        if (ops[i][0] == 3) {
            answers[count++] = ask(1, 1, n, ops[i][1], ops[i][2]);
            continue;
        }
        int move_to[3] = {0, 1, 2};
        long long move_add[3] = {0, 0, 0};
        for (int k = 0; k < 3; k++) {
            if (ops[i][0] == 1) move_add[k] = (long long)rate[k] * ops[i][3];
            else move_to[k] = ops[i][3];
        }
        update(1, 1, n, ops[i][1], ops[i][2], move_to, move_add);
    }
    return count;
}

int main(void) {
    int n, q, rate[3];
    if (scanf("%d %d %d %d %d", &n, &q, &rate[0], &rate[1], &rate[2]) != 5) return 0;
    int* temp = (int*)malloc(n * sizeof(int));
    int* fan = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &temp[i]);
    for (int i = 0; i < n; i++) scanf("%d", &fan[i]);
    int (*ops)[4] = malloc(q * sizeof(*ops));
    for (int i = 0; i < q; i++) {
        scanf("%d %d %d", &ops[i][0], &ops[i][1], &ops[i][2]);
        ops[i][3] = 0;
        if (ops[i][0] != 3) scanf("%d", &ops[i][3]);
    }
    long long* answers = (long long*)malloc(q * sizeof(long long));
    int count = hottest(n, rate, temp, fan, q, ops, answers);
    for (int i = 0; i < count; i++) printf("%lld\n", answers[i]);
    return 0;
}
