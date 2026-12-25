#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int total;
static long long* weighted;
static int* add;
static long long* plain;
static long long* heavy;

/* Adds v to add[d] and keeps all the sums. */
static void put(int d, int v) {
    add[d] += v;
    total += v;
    weighted[0] += (long long)v * d;
    plain[d >> 9] += v;
    heavy[d >> 9] += (long long)v * d;
}

/* The first place in the sorted a[0..m-1] with a value of at least x. */
static int lowerBound(const int* a, int m, int x) {
    int lo = 0, hi = m;
    while (lo < hi) {
        int mid = (lo + hi) >> 1;
        if (a[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

/* crowd[0] is station 1. Each question is {l, r}. Return the answers in their order. Put their number into *answers. */
long long* easy_rides(int n, const int* crowd, int q, int (*questions)[2], int* answers) {
    int* boards = calloc(n + 1, sizeof(int));
    int* calm = calloc(n + 1, sizeof(int));
    int* first = calloc(n, sizeof(int));
    int* after = calloc(q, sizeof(int));
    add = calloc(n + 1, sizeof(int));
    plain = calloc((n >> 9) + 1, sizeof(long long));
    heavy = calloc((n >> 9) + 1, sizeof(long long));
    weighted = calloc(1, sizeof(long long));
    total = 0;
    long long* closed = calloc(n, sizeof(long long));
    long long* closedBlock = calloc((n >> 9) + 1, sizeof(long long));
    long long* out = calloc(q, sizeof(long long));
    for (int j = 0; j < q; j++) {
        int r = questions[j][1] - 1;
        after[j] = first[r];
        first[r] = j + 1;
    }
    int m = 0, c = 0;
    long long closedTotal = 0;
    for (int r = 0; r < n; r++) {
        int x = crowd[r];
        while (c > 0 && crowd[calm[c - 1]] >= x) c--;
        int before = c > 0 ? calm[c - 1] : -1;
        calm[c++] = r;
        while (m > 0 && crowd[boards[m - 1]] < x) {
            m--;
            int i = boards[m];
            closed[i] = total;
            closedBlock[i >> 9] += total;
            closedTotal += total;
            put(m, -add[m]);
        }
        int d = lowerBound(boards, m, before + 1);
        if (d < m) put(d, 1);
        boards[m] = r;
        put(m, -total);  // station r starts with 0 rides
        m++;
        for (int j = first[r] - 1; j >= 0; j = after[j] - 1) {
            int l = questions[j][0] - 1;
            int answer = closedTotal;
        long long left = 0, leftHeavy = 0;
            for (int k = 0; k < l >> 9; k++) answer -= closedBlock[k];
            for (int i = (l >> 9) << 9; i < l; i++) answer -= closed[i];
            int s = lowerBound(boards, m, l);
            for (int k = 0; k < s >> 9; k++) {
                left += plain[k];
                leftHeavy += heavy[k];
            }
            for (int i = (s >> 9) << 9; i < s; i++) {
                left += add[i];
                leftHeavy += (long long)add[i] * i;
            }
            answer += left * (m - s) + (total - left) * m - (weighted[0] - leftHeavy);
            out[j] = answer;
        }
    }
    *answers = q;
    return out;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* crowd = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &crowd[i]);
    int (*questions)[2] = calloc(q, sizeof(*questions));
    for (int i = 0; i < q; i++) scanf("%d %d", &questions[i][0], &questions[i][1]);
    int answers;
    long long* out = easy_rides(n, crowd, q, questions, &answers);
    for (int i = 0; i < answers; i++) printf("%lld\n", out[i]);
    return 0;
}
