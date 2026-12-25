#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int t, s, a;
} Event;

static int by_time(const void* x, const void* y) {
    int a = ((const Event*)x)->t, b = ((const Event*)y)->t;
    return (a > b) - (a < b);
}

/* role[i] is 'S' or 'A'; slot i covers minutes l[i] up to, not including, r[i]. */
int earliest_start(int n, int p, int q, int d, const char* role, const int* l, const int* r) {
    Event* events = (Event*)malloc(2 * n * sizeof(Event));
    for (int i = 0; i < n; i++) {
        int s = role[i] == 'S', a = 1 - s;
        events[2 * i] = (Event){l[i], s, a};
        events[2 * i + 1] = (Event){r[i], -s, -a};
    }
    qsort(events, 2 * n, sizeof(Event), by_time);
    int surgeons = 0, others = 0, since = -1, answer = -1;
    int i = 0;
    while (i < 2 * n) {
        int now = events[i].t;
        while (i < 2 * n && events[i].t == now) {
            surgeons += events[i].s;
            others += events[i].a;
            i++;
        }
        int ok = surgeons >= p && others >= q;
        if (ok && since < 0) {
            since = now;
        } else if (!ok && since >= 0) {
            if (now - since >= d) {
                answer = since;
                break;
            }
            since = -1;
        }
    }
    free(events);
    return answer;
}

int main(void) {
    int n, p, q, d;
    if (scanf("%d %d %d %d", &n, &p, &q, &d) != 4) return 0;
    char* role = (char*)malloc(n);
    int* l = (int*)malloc(n * sizeof(int));
    int* r = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf(" %c %d %d", &role[i], &l[i], &r[i]);
    printf("%d\n", earliest_start(n, p, q, d, role, l, r));
    return 0;
}
