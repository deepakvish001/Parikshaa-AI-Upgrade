#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long floor_div(long long a, long long b) {
    long long q = a / b;
    return a % b < 0 ? q - 1 : q;
}

/* Writes the cuts of a cheapest loading with this fee, returns its number of carts.
   side = 1: fewest carts, side = -1: most carts. */
static int loading(long long fee, int side, int n, int least, const long long* before, int* cuts) {
    long long* value = (long long*)calloc(n + 1, sizeof(long long));
    long long* since = (long long*)calloc(n + 1, sizeof(long long)); /* the load from which a start is the best */
    int* carts = (int*)calloc(n + 1, sizeof(int));
    int* back = (int*)calloc(n + 1, sizeof(int));
    int* line = (int*)calloc(n + 1, sizeof(int));
    int head = 0, tail = 0;
    for (int end = least; end <= n; end++) {
        int fresh = end - least;
        if (fresh == 0 || fresh >= least) {
            long long start = -1;
            while (tail > head) {
                int old = line[tail - 1];
                long long rise = value[fresh] - value[old], run = 2 * (before[fresh] - before[old]);
                int wins_tie = carts[fresh] < carts[old];
                if (run == 0) start = rise < 0 || (rise == 0 && wins_tie) ? -1 : 4000000000000000000LL;
                else start = wins_tie ? -floor_div(-rise, run) : floor_div(rise, run) + 1;
                if (start > since[tail - 1]) break;
                tail--;
                start = -1;
            }
            line[tail] = fresh;
            since[tail++] = start;
        }
        long long load = before[end];
        while (head + 1 < tail && since[head + 1] <= load) head++;
        int cut = line[head];
        value[end] = value[cut] - 2 * load * before[cut] + 2 * load * load + fee;
        carts[end] = carts[cut] + side;
        back[end] = cut;
    }
    int pieces = abs(carts[n]);
    for (int at = n, i = pieces; i >= 0; i--) {
        cuts[i] = at;
        at = back[at];
    }
    free(value);
    free(since);
    free(carts);
    free(back);
    free(line);
    return pieces;
}

/* Writes the k numbers of sacks into sizes and returns the wear, or -1 if it is impossible. */
long long load_carts(int n, int k, int least, const int* weight, int* sizes) {
    if ((long long)k * least > n) return -1;
    long long* before = (long long*)calloc(n + 1, sizeof(long long));
    int* few = (int*)calloc(n + 2, sizeof(int));
    int* many = (int*)calloc(n + 2, sizeof(int));
    for (int i = 0; i < n; i++) before[i + 1] = before[i] + weight[i];
    long long lo = -before[n] * before[n] - 1, hi = before[n] * before[n] + 1;
    while (lo < hi) {
        long long fee = floor_div(lo + hi, 2);
        if (loading(fee, 1, n, least, before, few) <= k) hi = fee;
        else lo = fee + 1;
    }
    int ahead = k - loading(lo, 1, n, least, before, few), i = 0;
    loading(lo, -1, n, least, before, many);
    while (few[i + 1] < many[i + 1 + ahead]) i++;
    long long wear = 0;
    int from = 0;
    for (int c = 1; c <= k; c++) {
        int to = c <= i + ahead ? many[c] : few[c - ahead];
        long long load = before[to] - before[from];
        wear += load * load;
        sizes[c - 1] = to - from;
        from = to;
    }
    free(before);
    free(few);
    free(many);
    return wear;
}

int main(void) {
    int n, k, least;
    if (scanf("%d %d %d", &n, &k, &least) != 3) return 0;
    int* weight = (int*)malloc(n * sizeof(int));
    int* sizes = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &weight[i]);
    long long wear = load_carts(n, k, least, weight, sizes);
    printf("%lld\n", wear);
    if (wear >= 0)
        for (int i = 0; i < k; i++) printf("%d%c", sizes[i], i + 1 < k ? ' ' : '\n');
    free(weight);
    free(sizes);
    return 0;
}
