#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the ready minute of every student into ready, or -1 for one who walks away. */
void food_minutes(int n, const int* t, const int* d, const int* p, long long* ready) {
    long long* line = (long long*)malloc(n * sizeof(long long));
    int head = 0, tail = 0;
    for (int i = 0; i < n; i++) {
        while (head < tail && line[head] <= t[i]) head++;
        if (tail - head > p[i]) {
            ready[i] = -1;
        } else {
            long long start = head < tail ? line[tail - 1] : t[i];
            line[tail++] = start + d[i];
            ready[i] = start + d[i];
        }
    }
    free(line);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* t = (int*)malloc(n * sizeof(int));
    int* d = (int*)malloc(n * sizeof(int));
    int* p = (int*)malloc(n * sizeof(int));
    long long* ready = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &t[i], &d[i], &p[i]);
    food_minutes(n, t, d, p, ready);
    for (int i = 0; i < n; i++) printf("%lld\n", ready[i]);
    free(t);
    free(d);
    free(p);
    free(ready);
    return 0;
}
