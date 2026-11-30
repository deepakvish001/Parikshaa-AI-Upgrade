#include <stdio.h>

#define HOURS 24

/* Add one visitor who is inside in every hour s..e, both included. */
void add_visitor(int *cnt, int s, int e) {
    for (int h = s; h <= e; h++) cnt[h]++;
}

/* Only a strictly bigger count replaces best, so on a tie the smallest hour stays. */
int busiest_hour(const int *cnt) {
    int best = 0;
    for (int h = 1; h < HOURS; h++)
        if (cnt[h] > cnt[best]) best = h;
    return best;
}

/* Every one of the 24 hours is checked. */
int empty_hours(const int *cnt) {
    int empty = 0;
    for (int h = 0; h < HOURS; h++)
        if (cnt[h] == 0) empty++;
    return empty;
}

int main(void) {
    int n;
    int cnt[HOURS] = {0};
    if (scanf("%d", &n) != 1) return 0;
    for (int k = 0; k < n; k++) {
        int s, e;
        scanf("%d %d", &s, &e);
        add_visitor(cnt, s, e);
    }
    for (int h = 0; h < HOURS; h++) {
        if (h > 0) putchar(' ');
        printf("%d", cnt[h]);
    }
    printf("\n%d\n%d\n", busiest_hour(cnt), empty_hours(cnt));
    return 0;
}
