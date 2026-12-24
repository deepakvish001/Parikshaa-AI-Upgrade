#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_time(const void* a, const void* b) {
    int x = ((const int*)a)[0], y = ((const int*)b)[0];
    return (x > y) - (x < y);
}

/* Doctor i + 1 is on duty from start[i] to end[i]. Returns the length and writes the doctor. */
int worst_leave(int day, int n, const int* start, const int* end, int* doctor) {
    int (*events)[3] = malloc(2 * n * sizeof(*events));
    for (int i = 0; i < n; i++) {
        events[2 * i][0] = start[i];
        events[2 * i][1] = 1;
        events[2 * i][2] = i + 1;
        events[2 * i + 1][0] = end[i];
        events[2 * i + 1][1] = -1;
        events[2 * i + 1][2] = i + 1;
    }
    qsort(events, 2 * n, sizeof(*events), by_time);
    int* best = (int*)calloc(n + 1, sizeof(int));
    int count = 0, mix = 0, owner = 0, run = 0, zeros = 0, free_run = 0;
    int at = 0, k = 0;
    while (at < day) {
        while (k < 2 * n && events[k][0] == at) {
            count += events[k][1];
            mix ^= events[k][2];
            k++;
        }
        int nxt = k < 2 * n ? events[k][0] : day;
        int length = nxt - at;
        if (count == 0) {
            zeros += length;
            run += length;
            if (zeros > free_run) free_run = zeros;
        } else if (count == 1) {
            if (owner != 0 && owner != mix) run = zeros;
            owner = mix;
            run += length;
            zeros = 0;
        } else {
            owner = run = zeros = 0;
        }
        if (run > best[owner]) best[owner] = run;
        at = nxt;
    }
    int answer = -1;
    for (int i = 1; i <= n; i++) {
        int value = best[i] > free_run ? best[i] : free_run;
        if (value > answer) {
            answer = value;
            *doctor = i;
        }
    }
    free(best);
    free(events);
    return answer;
}

int main(void) {
    int day, n;
    if (scanf("%d %d", &day, &n) != 2) return 0;
    int* start = (int*)malloc(n * sizeof(int));
    int* end = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &start[i], &end[i]);
    int doctor = 1;
    int length = worst_leave(day, n, start, end, &doctor);
    printf("%d %d\n", length, doctor);
    return 0;
}
