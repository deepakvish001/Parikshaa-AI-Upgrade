#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int width;
static int *top_, *days;
static long long* sums;

/* adds to *found and *summed the values that set a new record above limit */
static void records(int node, int limit, int* found, long long* summed) {
    while (node < width) {
        if (top_[node] <= limit) return;
        int left = 2 * node;
        if (top_[left] <= limit) {
            node = left + 1;
        } else {
            *found += days[node];
            *summed += sums[node];
            node = left;
        }
    }
    if (top_[node] > limit) {
        *found += 1;
        *summed += top_[node];
    }
}

static void pull(int node) {
    int left = 2 * node, right = left + 1;
    top_[node] = top_[left] > top_[right] ? top_[left] : top_[right];
    days[node] = 0;
    sums[node] = 0;
    records(right, top_[left], &days[node], &sums[node]);
}

/* events[j] = {1, i, x, 0} day i becomes x, {2, l, r, h} question. Writes count and total of each question
   and returns the number of questions. */
int record_days(int n, const int* a, int q, int (*events)[4], int* counts, long long* totals) {
    width = 1;
    while (width < n) width *= 2;
    top_ = (int*)calloc(2 * width, sizeof(int));
    days = (int*)calloc(2 * width, sizeof(int));
    sums = (long long*)calloc(2 * width, sizeof(long long));
    for (int i = 0; i < n; i++) top_[width + i] = a[i];
    for (int node = width - 1; node > 0; node--) pull(node);
    int asked = 0;
    for (int j = 0; j < q; j++) {
        const int* e = events[j];
        if (e[0] == 1) {
            int node = width + e[1] - 1;
            top_[node] = e[2];
            for (node /= 2; node > 0; node /= 2) pull(node);
            continue;
        }
        int first[64], last[64], f = 0, g = 0;
        for (int lo = e[1] - 1 + width, hi = e[2] + width; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) first[f++] = lo++;
            if (hi & 1) last[g++] = --hi;
        }
        while (g > 0) first[f++] = last[--g];
        int h = e[3], record = h, found = 0;
        long long summed = 0;
        for (int i = 0; i < f; i++) {
            records(first[i], record, &found, &summed);
            if (top_[first[i]] > record) record = top_[first[i]];
        }
        counts[asked] = found;
        totals[asked++] = summed - (long long)found * h;
    }
    return asked;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int (*events)[4] = malloc(q * sizeof *events);
    for (int j = 0; j < q; j++) scanf("%d %d %d %d", &events[j][0], &events[j][1], &events[j][2], &events[j][3]);
    int* counts = (int*)malloc(q * sizeof(int));
    long long* totals = (long long*)malloc(q * sizeof(long long));
    int asked = record_days(n, a, q, events, counts, totals);
    for (int i = 0; i < asked; i++) printf("%d %lld\n", counts[i], totals[i]);
    free(a);
    free(events);
    free(counts);
    free(totals);
    return 0;
}
