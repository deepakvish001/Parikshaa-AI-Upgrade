#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int time, change; } Event;

static int by_time(const void* a, const void* b) {
    const Event* x = (const Event*)a;
    const Event* y = (const Event*)b;
    if (x->time != y->time) return x->time < y->time ? -1 : 1;
    return x->change - y->change;
}

/* busy holds b triples p, a, e. Returns the earliest start or -1. */
int earliest_slot(int n, int k, int d, int T, int b, const int* busy) {
    Event* events = (Event*)malloc((2 * b + 1) * sizeof(Event));
    int m = 0;
    for (int i = 0; i < b; i++) {
        events[m].time = busy[3 * i + 1];
        events[m++].change = 1;
        events[m].time = busy[3 * i + 2];
        events[m++].change = -1;
    }
    qsort(events, m, sizeof(Event), by_time);
    events[m].time = T;
    events[m].change = 0;
    int away = 0, last = 0, start = 0, answer = -1;
    for (int i = 0; i <= m; i++) {
        int time = events[i].time;
        if (time > last) {
            if (n - away < k) start = time;
            else if (time - start >= d) {
                answer = start;
                break;
            }
            last = time;
        }
        away += events[i].change;
    }
    free(events);
    return answer;
}

int main(void) {
    int n, k, d, T, b;
    if (scanf("%d %d %d %d %d", &n, &k, &d, &T, &b) != 5) return 0;
    int* busy = (int*)malloc((3 * b + 1) * sizeof(int));
    for (int i = 0; i < 3 * b; i++) scanf("%d", &busy[i]);
    printf("%d\n", earliest_slot(n, k, d, T, b, busy));
    free(busy);
    return 0;
}
