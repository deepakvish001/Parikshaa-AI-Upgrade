#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int size;
static long long total[1 << 17], low[1 << 17]; /* sum of the block, its lowest running total */
static int fresh[1 << 17];                     /* lows of the right half not above the lowest of the left half */

/* How many running totals of block x are at most bar and at most all earlier ones of the block. */
static int lows(int x, long long bar) {
    int found = 0;
    while (x < size) {
        if (low[x] > bar) return found;
        x *= 2;
        if (low[x] > bar) {
            bar -= total[x];
            x++;
        } else {
            found += fresh[x / 2];
        }
    }
    return found + (low[x] <= bar);
}

static void put(int j, int v) {
    int x = size + j;
    total[x] = low[x] = v;
    for (x /= 2; x > 0; x /= 2) {
        long long other = total[2 * x] + low[2 * x + 1];
        total[x] = total[2 * x] + total[2 * x + 1];
        low[x] = low[2 * x] < other ? low[2 * x] : other;
        fresh[x] = lows(2 * x + 1, low[2 * x] - total[2 * x]);
    }
}

/* bar is minus the queue just before the block; it is moved past the block. */
static int walk(int x, int lo, int hi, int s, int e, long long* bar) {
    if (lo > e) return 0;
    if (hi < s || (lo >= s && hi <= e)) {
        int found = lo >= s ? lows(x, *bar) : 0;
        *bar = (*bar < low[x] ? *bar : low[x]) - total[x];
        return found;
    }
    int mid = (lo + hi) / 2;
    int found = walk(2 * x, lo, mid, s, e, bar);
    return found + walk(2 * x + 1, mid + 1, hi, s, e, bar);
}

/* Adds item i to the list of a station; -1 ends a list. */
static void link_item(int* head, int* after, int station, int i) {
    after[i] = head[station];
    head[station] = i;
}

/* minutes[j] is {l, r, v}, questions[i] is {p, s, e}. Writes the answers to out. */
void empty_minutes(int n, const int* people, int m, int (*minutes)[3], int k, int (*questions)[3], int* out) {
    int* head = (int*)malloc(3 * (n + 2) * sizeof(int));
    int* after = (int*)malloc((2 * m + k) * sizeof(int));
    int *begin = head, *stop = head + n + 2, *asked = stop + n + 2;
    int *next_begin = after, *next_stop = after + m, *next_asked = after + 2 * m;
    for (int i = 0; i < 3 * (n + 2); i++) head[i] = -1;
    for (int j = 0; j < m; j++) {
        link_item(begin, next_begin, minutes[j][0], j);
        link_item(stop, next_stop, minutes[j][1] + 1, j);
    }
    for (int i = 0; i < k; i++) link_item(asked, next_asked, questions[i][0], i);
    size = 1;
    while (size < m) size *= 2;
    for (int x = size - 1; x > 0; x--) fresh[x] = lows(2 * x + 1, 0);
    for (int station = 1; station <= n; station++) {
        for (int j = stop[station]; j >= 0; j = next_stop[j]) put(j, 0);
        for (int j = begin[station]; j >= 0; j = next_begin[j]) put(j, minutes[j][2]);
        for (int i = asked[station]; i >= 0; i = next_asked[i]) {
            long long bar = -(long long)people[station - 1];
            out[i] = walk(1, 0, size - 1, questions[i][1] - 1, questions[i][2] - 1, &bar);
        }
    }
    free(head);
    free(after);
}

int main(void) {
    int n, w, d, c, h;
    if (scanf("%d %d %d %d %d", &n, &w, &d, &c, &h) != 5) return 0;
    int m = w * d, k = c * h;
    int* people = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &people[i]);
    int (*minutes)[3] = malloc(m * sizeof(*minutes));
    int (*questions)[3] = malloc(k * sizeof(*questions));
    for (int j = 0; j < w; j++) scanf("%d %d %d", &minutes[j][0], &minutes[j][1], &minutes[j][2]);
    for (int j = w; j < m; j++) memcpy(minutes[j], minutes[j - w], sizeof(minutes[j]));
    for (int i = 0; i < k; i++) {
        if (i % h == 0) {
            scanf("%d %d %d", &questions[i][0], &questions[i][1], &questions[i][2]);
        } else {
            memcpy(questions[i], questions[i - 1], sizeof(questions[i]));
            questions[i][0]++;
        }
    }
    int* out = (int*)malloc(k * sizeof(int));
    empty_minutes(n, people, m, minutes, k, questions, out);
    for (int i = 0; i < k; i++) printf("%d\n", out[i]);
    free(people);
    free(minutes);
    free(questions);
    free(out);
    return 0;
}
