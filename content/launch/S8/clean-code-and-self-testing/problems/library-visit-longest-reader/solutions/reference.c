#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int id, time, at;
    char kind;
} Row;

static int byMember(const void* a, const void* b) {
    const Row* x = a;
    const Row* y = b;
    if (x->id != y->id) return x->id < y->id ? -1 : 1;
    return x->at - y->at;
}

/* kinds[i] is 'I' or 'O'. Returns the id (or 0) and writes the total minutes. */
int longest_reader(int n, const char* kinds, const int* times, const int* ids, int close, long long* minutes) {
    Row* rows = malloc(n * sizeof(Row));
    for (int i = 0; i < n; i++) rows[i] = (Row){ids[i], times[i], i, kinds[i]};
    qsort(rows, n, sizeof(Row), byMember);
    int bestId = 0;
    long long bestMinutes = 0, total = 0;
    int start = -1;
    for (int i = 0; i < n; i++) {
        if (rows[i].kind == 'I') {
            if (start < 0) start = rows[i].time;
        } else if (start >= 0) {
            total += rows[i].time - start;
            start = -1;
        }
        if (i + 1 < n && rows[i + 1].id == rows[i].id) continue;
        if (start >= 0) total += close - start;
        if (total > bestMinutes) {
            bestMinutes = total;
            bestId = rows[i].id;
        }
        total = 0;
        start = -1;
    }
    free(rows);
    *minutes = bestMinutes;
    return bestId;
}

int main(void) {
    int n, close;
    if (scanf("%d %d", &n, &close) != 2) return 0;
    char* kinds = malloc(n);
    int* times = malloc(n * sizeof(int));
    int* ids = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++)
        if (scanf(" %c %d %d", &kinds[i], &times[i], &ids[i]) != 3) return 0;
    long long minutes;
    int member = longest_reader(n, kinds, times, ids, close, &minutes);
    printf("%d %lld\n", member, minutes);
    free(kinds);
    free(times);
    free(ids);
    return 0;
}
