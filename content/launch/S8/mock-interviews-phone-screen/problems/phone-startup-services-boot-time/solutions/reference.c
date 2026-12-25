#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* t[1..n] are start times in ms; rule i says before[i] finishes before after[i] begins.
   Returns the ready time or -1, and writes how many services never start. */
long long boot_time(int n, int m, const int* t, const int* before, const int* after, int* stuck) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((m + 1) * sizeof(int));
    int* waits = (int*)calloc(n + 1, sizeof(int));
    int* ready = (int*)malloc(n * sizeof(int));
    long long* begin = (long long*)calloc(n + 1, sizeof(long long));
    for (int s = 0; s <= n; s++) head[s] = -1;
    for (int i = 0; i < m; i++) {
        next[i] = head[before[i]];
        head[before[i]] = i;
        waits[after[i]]++;
    }
    int size = 0;
    for (int s = 1; s <= n; s++)
        if (waits[s] == 0) ready[size++] = s;
    long long last = 0;
    for (int at = 0; at < size; at++) {
        int s = ready[at];
        long long finish = begin[s] + t[s];
        if (finish > last) last = finish;
        for (int i = head[s]; i >= 0; i = next[i]) {
            int b = after[i];
            if (finish > begin[b]) begin[b] = finish;
            if (--waits[b] == 0) ready[size++] = b;
        }
    }
    *stuck = n - size;
    free(head);
    free(next);
    free(waits);
    free(ready);
    free(begin);
    return size < n ? -1 : last;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* t = (int*)calloc(n + 1, sizeof(int));
    int* before = (int*)malloc((m + 1) * sizeof(int));
    int* after = (int*)malloc((m + 1) * sizeof(int));
    for (int s = 1; s <= n; s++) scanf("%d", &t[s]);
    for (int i = 0; i < m; i++) scanf("%d %d", &before[i], &after[i]);
    int stuck;
    long long time = boot_time(n, m, t, before, after, &stuck);
    printf("%lld %d\n", time, stuck);
    free(t);
    free(before);
    free(after);
    return 0;
}
