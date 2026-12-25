#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define BASE (1LL << 16)
#define NONE (-(1LL << 61))

/* e, o: an even or odd number of children look for a partner here;
   e2, o2: the same, and one grandchild will be the partner of this farm. */
typedef struct {
    long long e, o, e2, o2;
} State;

static long long hi2(long long a, long long b) { return a > b ? a : b; }

/* Best doubled value * BASE + used farms when every pair pays the fee. */
static long long solve(int n, const int* gain, const int* parent, const int* toll, long long fee, State* state) {
    for (int v = 1; v <= n; v++) state[v] = (State){0, NONE, NONE, NONE};
    for (int v = n; v > 1; v--) {
        State s = state[v], *p = &state[parent[v]], q = *p;
        long long own = (2 * gain[v] - fee) * BASE + 1, road = 2 * toll[v] * BASE;
        long long done = hi2(s.e, hi2(s.o, s.e2) + own);
        long long seek = s.e + own - road;
        long long child = hi2(s.o, s.o2 + own) - road;
        p->e = hi2(q.e + done, q.o + seek);
        p->o = hi2(NONE, hi2(q.o + done, q.e + seek));
        p->e2 = hi2(hi2(NONE, q.e2 + done), hi2(q.o2 + seek, q.e + child));
        p->o2 = hi2(hi2(NONE, q.o2 + done), hi2(q.e2 + seek, q.o + child));
    }
    return hi2(state[1].e, hi2(state[1].o, state[1].e2) + (2 * gain[1] - fee) * BASE + 1);
}

/* Lists are 1-based. Returns the largest total of exactly k pairs. */
long long best_pairs(int n, int k, const int* gain, const int* parent, const int* toll) {
    State* state = (State*)malloc((n + 1) * sizeof(State));
    long long lo = 0, hi = 0;
    for (int v = 1; v <= n; v++) {
        lo -= 2 * toll[v];
        hi = hi2(hi, 2LL * gain[v] + 1);
    }
    while (hi - lo > 1) {
        long long fee = lo + (hi - lo) / 2;
        if (solve(n, gain, parent, toll, fee, state) % BASE / 2 >= k) lo = fee;
        else hi = fee;
    }
    long long answer = (solve(n, gain, parent, toll, lo, state) / BASE + 2 * lo * k) / 2;
    free(state);
    return answer;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* gain = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* toll = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &gain[i]);
    for (int i = 2; i <= n; i++) scanf("%d %d", &parent[i], &toll[i]);
    printf("%lld\n", best_pairs(n, k, gain, parent, toll));
    free(gain);
    free(parent);
    free(toll);
    return 0;
}
