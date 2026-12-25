#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int width;
static int* pushed;
static long long *taken, *hours_of;

static void put(int node, int v) {
    pushed[node] = v > 0;
    taken[node] = v < 0 ? -(long long)v : 0;
    hours_of[node] = v > 0 ? v : 0;
}

/* hours of the k oldest slips that the block of this node leaves */
static long long oldest(int node, long long k) {
    long long total = 0;
    while (node < width) {
        int left = 2 * node;
        long long alive = pushed[left] - taken[left + 1];
        if (k <= alive) {
            node = left;
        } else {
            if (alive > 0) {
                total += hours_of[node] - hours_of[left + 1];
                k -= alive;
            }
            node = left + 1;
        }
    }
    return k > 0 ? total + hours_of[node] : total;
}

static void pull(int node) {
    int left = 2 * node, right = left + 1;
    long long alive = pushed[left] - taken[right];
    if (alive > 0) {
        long long kept = oldest(left, alive);
        pushed[node] = (int)alive + pushed[right];
        taken[node] = taken[left];
        hours_of[node] = hours_of[right] + kept;
    } else {
        pushed[node] = pushed[right];
        taken[node] = taken[left] - alive;
        hours_of[node] = hours_of[right];
    }
}

/* events[j] = {1, i, x} slot i becomes x, {2, l, r} question. Returns the number of answers. */
int pending_hours(int n, const int* slot, int q, int (*events)[3], long long* answers) {
    width = 1;
    while (width < n) width *= 2;
    pushed = (int*)calloc(2 * width, sizeof(int));
    taken = (long long*)calloc(2 * width, sizeof(long long));
    hours_of = (long long*)calloc(2 * width, sizeof(long long));
    for (int i = 0; i < n; i++) put(width + i, slot[i]);
    for (int node = width - 1; node > 0; node--) pull(node);
    int count = 0;
    for (int j = 0; j < q; j++) {
        const int* e = events[j];
        if (e[0] == 1) {
            int node = width + e[1] - 1;
            put(node, e[2]);
            for (node /= 2; node > 0; node /= 2) pull(node);
            continue;
        }
        int first[64], last[64], f = 0, g = 0;
        for (int lo = e[1] - 1 + width, hi = e[2] + width; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) first[f++] = lo++;
            if (hi & 1) last[g++] = --hi;
        }
        while (g > 0) first[f++] = last[--g];
        long long total = 0, waiting = 0;
        for (int i = f - 1; i >= 0; i--) {
            int node = first[i];
            long long alive = pushed[node] - waiting;
            if (alive > 0) {
                total += oldest(node, alive);
                waiting = taken[node];
            } else {
                waiting = taken[node] - alive;
            }
        }
        answers[count++] = total;
    }
    return count;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* slot = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &slot[i]);
    int (*events)[3] = malloc(q * sizeof *events);
    for (int j = 0; j < q; j++) scanf("%d %d %d", &events[j][0], &events[j][1], &events[j][2]);
    long long* answers = (long long*)malloc(q * sizeof(long long));
    int count = pending_hours(n, slot, q, events, answers);
    for (int i = 0; i < count; i++) printf("%lld\n", answers[i]);
    free(slot);
    free(events);
    free(answers);
    return 0;
}
