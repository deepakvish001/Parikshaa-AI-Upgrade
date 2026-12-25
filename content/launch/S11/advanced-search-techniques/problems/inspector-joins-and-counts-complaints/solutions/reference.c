#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long *one, *two;
static int size_;
static void point(int pos, long long u, long long v) {
    for (; pos <= size_; pos += pos & -pos) {
        one[pos] += u;
        two[pos] += v;
    }
}
static void add(const long long* e) {
    point((int)e[0], e[2], e[2] * (e[0] - 1));
    point((int)e[1] + 1, -e[2], -e[2] * e[1]);
}
static long long upto(long long i) {
    long long u = 0, v = 0;
    for (int pos = (int)i; pos > 0; pos &= pos - 1) {
        u += one[pos];
        v += two[pos];
    }
    return u * i - v;
}

/* events has m triples x, y, w; who has q quadruples l, r, s, need. Writes the days into out. */
void reach_days(int n, int m, const long long* events, int q, const long long* who, int* out) {
    size_ = n;
    one = (long long*)calloc(n + 2, sizeof(long long));
    two = (long long*)calloc(n + 2, sizeof(long long));
    int* head = (int*)malloc((m + 1) * sizeof(int));
    int* next = (int*)malloc(q * sizeof(int));
    int* hi = (int*)malloc(q * sizeof(int));
    long long* target = (long long*)malloc(q * sizeof(long long));
    for (int d = 0; d <= m; d++) head[d] = -1;
    for (int j = 0; j < q; j++) {
        int s = (int)who[4 * j + 2];
        next[j] = head[s];
        head[s] = j;
    }
    for (int day = 1; day <= m; day++) {
        for (int j = head[day]; j >= 0; j = next[j]) target[j] = who[4 * j + 3] + upto(who[4 * j + 1]) - upto(who[4 * j] - 1);
        add(events + 3 * (day - 1));
    }
    for (int j = 0; j < q; j++) {
        out[j] = (int)who[4 * j + 2];
        hi[j] = m + 1;
    }
    while (1) {
        int active = 0;
        for (int d = 0; d <= m; d++) head[d] = -1;
        for (int j = 0; j < q; j++)
            if (out[j] < hi[j]) {
                int mid = (out[j] + hi[j]) / 2;
                next[j] = head[mid];
                head[mid] = j;
                active = 1;
            }
        if (!active) break;
        memset(one, 0, (n + 2) * sizeof(long long));
        memset(two, 0, (n + 2) * sizeof(long long));
        for (int day = 1; day <= m; day++) {
            add(events + 3 * (day - 1));
            for (int j = head[day]; j >= 0; j = next[j]) {
                if (upto(who[4 * j + 1]) - upto(who[4 * j] - 1) >= target[j]) hi[j] = day;
                else out[j] = day + 1;
            }
        }
    }
    for (int j = 0; j < q; j++)
        if (out[j] > m) out[j] = -1;
    free(one);
    free(two);
    free(head);
    free(next);
    free(hi);
    free(target);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    long long* events = (long long*)malloc(3 * m * sizeof(long long));
    long long* who = (long long*)malloc(4 * q * sizeof(long long));
    for (int i = 0; i < 3 * m; i++) scanf("%lld", &events[i]);
    for (int i = 0; i < 4 * q; i++) scanf("%lld", &who[i]);
    int* out = (int*)malloc(q * sizeof(int));
    reach_days(n, m, events, q, who, out);
    for (int j = 0; j < q; j++) printf("%d\n", out[j]);
    return 0;
}
