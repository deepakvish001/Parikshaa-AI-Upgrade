#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up[10001], turn[10001], members[10001], logs[10001], logged;
static long long here[10001], there[10001];
static const int *ls, *rs;

static long long least(long long a, long long b) { return a < b ? a : b; }

static long long join(int a, int b, long long total) {
    int t = 1;
    while (up[a] != a) {
        t ^= turn[a];
        a = up[a];
    }
    while (up[b] != b) {
        t ^= turn[b];
        b = up[b];
    }
    if (a == b) return t ? -1 : total;
    if (members[a] < members[b]) {
        int c = a;
        a = b;
        b = c;
    }
    total -= least(here[a], there[a]) + least(here[b], there[b]);
    up[b] = a;
    turn[b] = t;
    members[a] += members[b];
    here[a] += t ? there[b] : here[b];
    there[a] += t ? here[b] : there[b];
    logs[logged++] = b;
    return total + least(here[a], there[a]);
}

static void take_back(void) {
    while (logged > 0) {
        int b = logs[--logged], a = up[b];
        members[a] -= members[b];
        here[a] -= turn[b] ? there[b] : here[b];
        there[a] -= turn[b] ? here[b] : there[b];
        up[b] = b;
        turn[b] = 0;
    }
}

static int by_right(const void* x, const void* y) { return rs[*(const int*)x] - rs[*(const int*)y]; }

/* pay[c] belongs to crossing c; road i joins from[i] and to[i] (index 0 is not used); visit x is l[x]..r[x]. Fills answers[0..q-1]. */
void guard_costs(int n, const long long* pay, int m, const int* from, const int* to, int q, const int* l, const int* r,
                 long long* answers) {
    int size = (int)(m / sqrt(1.4 * q));
    if (size < 1) size = 1;
    int blocks = m / size + 1;
    int* start = (int*)calloc(blocks + 2, sizeof(int));
    int* order = (int*)malloc(q * sizeof(int));
    for (int x = 0; x < q; x++) start[l[x] / size + 2]++;
    for (int g = 0; g <= blocks; g++) start[g + 1] += start[g];
    for (int x = 0; x < q; x++) order[start[l[x] / size + 1]++] = x;
    ls = l;
    rs = r;
    for (int x = 0; x < q; x++) answers[x] = -1;
    for (int g = 0; g < blocks; g++) {
        if (start[g] == start[g + 1]) continue;
        qsort(order + start[g], start[g + 1] - start[g], sizeof(int), by_right);
        int end = (g + 1) * size, done = end - 1;
        for (int i = 0; i <= n; i++) {
            up[i] = i;
            turn[i] = 0;
            members[i] = 1;
            here[i] = pay[i];
            there[i] = 0;
        }
        long long total = 0;
        for (int k = start[g]; k < start[g + 1]; k++) {
            int x = order[k];
            while (done < r[x] && total >= 0) {
                done++;
                logged = 0;
                total = join(from[done], to[done], total);
            }
            if (total < 0) break;
            logged = 0;
            long long cost = total;
            for (int i = l[x]; i < end && i <= r[x] && cost >= 0; i++) cost = join(from[i], to[i], cost);
            answers[x] = cost;
            take_back();
        }
    }
    free(start);
    free(order);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    long long* pay = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) scanf("%lld", &pay[i]);
    int* from = (int*)calloc(m + 1, sizeof(int));
    int* to = (int*)calloc(m + 1, sizeof(int));
    for (int i = 1; i <= m; i++) scanf("%d %d", &from[i], &to[i]);
    int* l = (int*)malloc(q * sizeof(int));
    int* r = (int*)malloc(q * sizeof(int));
    for (int x = 0; x < q; x++) scanf("%d %d", &l[x], &r[x]);
    long long* answers = (long long*)malloc(q * sizeof(long long));
    guard_costs(n, pay, m, from, to, q, l, r, answers);
    for (int x = 0; x < q; x++) printf("%lld\n", answers[x]);
    return 0;
}
