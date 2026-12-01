#include <stdio.h>

static int a[100000];

/* Compare every score after box 0 with the first score. Only a strictly bigger score counts. */
int count_beats_first(const int *a, int n) {
    int first = a[0];
    int count = 0;
    for (int i = 1; i < n; i++) {
        if (a[i] > first) {
            count++;
        }
    }
    return count;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", count_beats_first(a, n));
    return 0;
}
