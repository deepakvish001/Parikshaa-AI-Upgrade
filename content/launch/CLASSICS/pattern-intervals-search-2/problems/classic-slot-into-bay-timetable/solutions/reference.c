#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the new timetable into new_start and new_end and returns its length. */
int add_booking(int n, const int* start, const int* end, int s, int e, int* new_start, int* new_end) {
    int i = 0, m = 0;
    while (i < n && end[i] < s) {
        new_start[m] = start[i];
        new_end[m] = end[i];
        m++;
        i++;
    }
    while (i < n && start[i] <= e) {
        if (start[i] < s) s = start[i];
        if (end[i] > e) e = end[i];
        i++;
    }
    new_start[m] = s;
    new_end[m] = e;
    m++;
    while (i < n) {
        new_start[m] = start[i];
        new_end[m] = end[i];
        m++;
        i++;
    }
    return m;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* start = (int*)malloc((n + 1) * sizeof(int));
    int* end = (int*)malloc((n + 1) * sizeof(int));
    int* new_start = (int*)malloc((n + 1) * sizeof(int));
    int* new_end = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &start[i], &end[i]);
    int s, e;
    scanf("%d %d", &s, &e);
    int m = add_booking(n, start, end, s, e, new_start, new_end);
    printf("%d\n", m);
    for (int i = 0; i < m; i++) printf("%d %d\n", new_start[i], new_end[i]);
    free(start);
    free(end);
    free(new_start);
    free(new_end);
    return 0;
}
