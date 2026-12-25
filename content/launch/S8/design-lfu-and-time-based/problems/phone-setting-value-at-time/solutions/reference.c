#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define IDS 100001
typedef struct {
    int *times[IDS], *values[IDS];
    int len[IDS], cap[IDS];
} Log;

Log* log_new(void) {
    return (Log*)calloc(1, sizeof(Log));
}

int change(Log* l, int s, int time, int value) {
    int n = l->len[s];
    if (n == l->cap[s]) {
        l->cap[s] = n ? 2 * n : 4;
        l->times[s] = (int*)realloc(l->times[s], l->cap[s] * sizeof(int));
        l->values[s] = (int*)realloc(l->values[s], l->cap[s] * sizeof(int));
    }
    int old = n ? l->values[s][n - 1] : -1;
    l->times[s][n] = time;
    l->values[s][n] = value;
    l->len[s] = n + 1;
    return old;
}

int value_at(Log* l, int s, int time) {
    int lo = 0, hi = l->len[s];
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (l->times[s][mid] <= time) lo = mid + 1;
        else hi = mid;
    }
    return lo ? l->values[s][lo - 1] : -1;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    Log* log = log_new();
    while (q--) {
        char op;
        int setting, time, value;
        if (scanf(" %c %d %d", &op, &setting, &time) != 3) break;
        if (op == 'G') printf("%d\n", value_at(log, setting, time));
        else if (scanf("%d", &value) == 1) printf("%d\n", change(log, setting, time, value));
    }
    return 0;
}
