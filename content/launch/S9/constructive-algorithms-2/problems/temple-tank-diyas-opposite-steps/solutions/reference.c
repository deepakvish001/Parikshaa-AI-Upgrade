#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const int* spot_of;

static int by_spot(const void* x, const void* y) {
    int i = *(const int*)x, j = *(const int*)y;
    if (spot_of[i] != spot_of[j]) return spot_of[i] < spot_of[j] ? -1 : 1;
    return i < j ? -1 : i > j;
}

static int by_value(const void* x, const void* y) {
    int i = *(const int*)x, j = *(const int*)y;
    return i < j ? -1 : i > j;
}

/* Write the lines of a plan into pi, pj, ps and return their number, or -1 if the pattern cannot be made. */
int diya_moves(int n, int m, const int* a, const int* b, int* pi, int* pj, long long* ps) {
    long long gap = 0;
    for (int i = 0; i < m; i++) gap += (long long)a[i] - b[i];
    if (gap % n != 0) return -1;
    long long shift = gap / n;
    int* order = (int*)malloc(m * sizeof(int));
    int* goal = (int*)malloc(m * sizeof(int));
    long long* walk = (long long*)malloc(m * sizeof(long long));
    for (int i = 0; i < m; i++) order[i] = i, goal[i] = b[i];
    spot_of = a;
    qsort(order, m, sizeof(int), by_spot);
    qsort(goal, m, sizeof(int), by_value);
    for (int place = 0; place < m; place++) {
        int diya = order[place];
        long long to = place + shift;
        long long at = ((to % m) + m) % m;
        long long turns = (to - at) / m;
        walk[diya] = goal[at] + turns * n - a[diya];
    }
    int* plus = (int*)malloc(m * sizeof(int));
    int* minus = (int*)malloc(m * sizeof(int));
    int p = 0, q = 0;
    for (int k = 0; k < m; k++) {
        int i = order[k];
        if (walk[i] > 0) plus[p++] = i;
        if (walk[i] < 0) minus[q++] = i;
    }
    int lines = 0, x = 0, y = 0;
    while (x < p) {
        int i = plus[x], j = minus[y];
        long long s = walk[i] < -walk[j] ? walk[i] : -walk[j];
        walk[i] -= s;
        walk[j] += s;
        pi[lines] = i + 1, pj[lines] = j + 1, ps[lines] = s;
        lines++;
        if (walk[i] == 0) x++;
        if (walk[j] == 0) y++;
    }
    free(order);
    free(goal);
    free(walk);
    free(plus);
    free(minus);
    return lines;
}

int main(void) {
    static int a[30005], b[30005], pi[30005], pj[30005];
    static long long ps[30005];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d", &a[i]);
    for (int i = 0; i < m; i++) scanf("%d", &b[i]);
    int lines = diya_moves(n, m, a, b, pi, pj, ps);
    if (lines < 0) {
        puts("-1");
        return 0;
    }
    long long total = 0;
    for (int k = 0; k < lines; k++) total += ps[k];
    printf("%lld %d\n", total, lines);
    for (int k = 0; k < lines; k++) printf("%d %d %lld\n", pi[k], pj[k], ps[k]);
    return 0;
}
