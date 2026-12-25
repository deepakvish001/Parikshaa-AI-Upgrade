#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up(const void* p, const void* q) {
    long long a = *(const long long*)p, b = *(const long long*)q;
    return a < b ? -1 : a > b;
}
/* Shift i is [s[i], e[i]). Returns the nurse number from 1 and writes her alone minutes. */
int loneliest(int n, const int* s, const int* e, long long* minutes) {
    long long* events = (long long*)malloc(2 * n * sizeof(long long));
    for (int i = 0; i < n; i++) {
        events[2 * i] = ((long long)s[i] << 20) | (i + 1);
        events[2 * i + 1] = ((long long)e[i] << 20) | (1 << 19) | (i + 1);
    }
    qsort(events, 2 * n, sizeof(long long), up);
    long long* alone = (long long*)calloc(n + 1, sizeof(long long));
    int on = 0, who = 0;
    long long before = 0;
    for (int i = 0; i < 2 * n; i++) {
        long long time = events[i] >> 20;
        if (on == 1) alone[who] += time - before;
        on += (events[i] & (1 << 19)) == 0 ? 1 : -1;
        who ^= (int)(events[i] & ((1 << 19) - 1));
        before = time;
    }
    int best = 1;
    for (int i = 2; i <= n; i++)
        if (alone[i] > alone[best]) best = i;
    *minutes = alone[best];
    free(events);
    free(alone);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* s = (int*)malloc(n * sizeof(int));
    int* e = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &s[i], &e[i]);
    long long minutes;
    int nurse = loneliest(n, s, e, &minutes);
    printf("%d %lld\n", nurse, minutes);
    free(s);
    free(e);
    return 0;
}
