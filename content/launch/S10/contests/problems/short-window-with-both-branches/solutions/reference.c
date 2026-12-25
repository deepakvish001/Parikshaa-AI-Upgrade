#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int compare_events(const void* p, const void* q) {
    long long a = *(const long long*)p, b = *(const long long*)q;
    return (a > b) - (a < b);
}

/* Returns the smallest length, or -1. */
int shortest_span(const int* main_times, int n, const int* feature, int m, int x, int y) {
    int size = n + m;
    long long* events = malloc(size * sizeof(long long));
    for (int i = 0; i < n; i++) events[i] = 2LL * main_times[i];
    for (int i = 0; i < m; i++) events[n + i] = 2LL * feature[i] + 1;
    qsort(events, size, sizeof(long long), compare_events);
    int have[2] = {0, 0};
    int left = 0, best = -1;
    for (int right = 0; right < size; right++) {
        have[events[right] % 2]++;
        while (have[0] >= x && have[1] >= y) {
            int span = (int)(events[right] / 2 - events[left] / 2);
            if (best < 0 || span < best) best = span;
            have[events[left] % 2]--;
            left++;
        }
    }
    free(events);
    return best;
}

int main(void) {
    int n, m, x, y;
    if (scanf("%d %d %d %d", &n, &m, &x, &y) != 4) return 0;
    int* a = malloc(n * sizeof(int));
    int* b = malloc(m * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < m; i++) scanf("%d", &b[i]);
    printf("%d\n", shortest_span(a, n, b, m, x, y));
    free(a);
    free(b);
    return 0;
}
