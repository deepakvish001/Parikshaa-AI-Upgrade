#include <stdio.h>
#include <stdlib.h>

/* The template: read every event as hall and 2 minutes of the day (scanf reads "HH:MM" with "%d:%d"). */
void solve(int n, int *hall, int *start, int *end) {
    /* TODO: print the number of clash blocks, each block "hall HH:MM HH:MM", then "hall busy" */
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *hall = malloc(sizeof(int) * (size_t)n), *start = malloc(sizeof(int) * (size_t)n), *end = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) {
        int sh, sm, eh, em;
        if (scanf("%d %d:%d %d:%d", &hall[i], &sh, &sm, &eh, &em) != 5) return 0;
        start[i] = sh * 60 + sm;
        end[i] = eh * 60 + em;
    }
    solve(n, hall, start, end);
    return 0;
}
