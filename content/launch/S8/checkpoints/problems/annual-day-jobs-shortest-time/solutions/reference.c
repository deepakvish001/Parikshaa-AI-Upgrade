#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Job to[i] waits for job from[i], i < m. Jobs are 1..n, time[0] is job 1. */
long long ready_time(int n, const int* time, int m, const int* from, const int* to) {
    int* head = (int*)malloc(n * sizeof(int));
    int* next_rule = (int*)malloc((m + 1) * sizeof(int));
    int* waiting = (int*)calloc(n, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    long long* start = (long long*)calloc(n, sizeof(long long));
    for (int i = 0; i < n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        next_rule[i] = head[from[i] - 1];
        head[from[i] - 1] = i;
        waiting[to[i] - 1]++;
    }
    int size = 0;
    for (int i = 0; i < n; i++)
        if (waiting[i] == 0) order[size++] = i;
    long long best = 0;
    for (int h = 0; h < size; h++) {
        int job = order[h];
        long long finish = start[job] + time[job];
        if (finish > best) best = finish;
        for (int e = head[job]; e >= 0; e = next_rule[e]) {
            int other = to[e] - 1;
            if (finish > start[other]) start[other] = finish;
            if (--waiting[other] == 0) order[size++] = other;
        }
    }
    free(head); free(next_rule); free(waiting); free(order); free(start);
    return size == n ? best : -1;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* time = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &time[i]);
    int* from = (int*)malloc((m + 1) * sizeof(int));
    int* to = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &from[i], &to[i]);
    printf("%lld\n", ready_time(n, time, m, from, to));
    free(time); free(from); free(to);
    return 0;
}
