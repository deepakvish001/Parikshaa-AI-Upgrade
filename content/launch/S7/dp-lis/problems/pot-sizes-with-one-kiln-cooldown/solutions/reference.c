#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Places x in the sorted ends and returns the new size. */
static int place(int* ends, int size, int x) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (ends[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    ends[lo] = x;
    return lo == size ? size + 1 : size;
}

/* The largest number of pots with at most one cool-down. */
int most_pots(int n, const int* s) {
    static int after[100005], ends[100005];
    int size = 0;
    after[n] = 0;
    for (int i = n - 1; i >= 0; i--) {
        size = place(ends, size, -s[i]);
        after[i] = size;
    }
    size = 0;
    int best = after[0];
    for (int i = 0; i < n; i++) {
        size = place(ends, size, s[i]);
        if (size + after[i + 1] > best) best = size + after[i + 1];
    }
    return best;
}

int main(void) {
    int n;
    static int s[100005];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &s[i]);
    printf("%d\n", most_pots(n, s));
    return 0;
}
