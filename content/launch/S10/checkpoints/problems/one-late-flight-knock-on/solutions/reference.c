#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* buffer[j] is the spare time after flight j+1. Question k is start[k] (from 1) and delay[k]. Fill late[k] and total[k]. */
void knock_on(int n, const int* buffer, int q, const int* start, const int* delay, long long* late, long long* total) {
    long long* before = (long long*)calloc(n, sizeof(long long));
    long long* running = (long long*)calloc(n + 1, sizeof(long long));
    for (int j = 1; j < n; j++) before[j] = before[j - 1] + buffer[j - 1];
    for (int j = 0; j < n; j++) running[j + 1] = running[j] + before[j];
    for (int k = 0; k < q; k++) {
        int first = start[k] - 1;
        int low = first, stop = n;
        while (low < stop) {
            int mid = (low + stop) / 2;
            if (before[mid] < before[first] + delay[k]) low = mid + 1;
            else stop = mid;
        }
        late[k] = stop - first;
        total[k] = late[k] * (delay[k] + before[first]) - (running[stop] - running[first]);
    }
    free(before);
    free(running);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* buffer = (int*)calloc(n, sizeof(int));
    for (int j = 0; j < n - 1; j++) scanf("%d", &buffer[j]);
    int* start = (int*)malloc(q * sizeof(int));
    int* delay = (int*)malloc(q * sizeof(int));
    for (int k = 0; k < q; k++) scanf("%d %d", &start[k], &delay[k]);
    long long* late = (long long*)calloc(q, sizeof(long long));
    long long* total = (long long*)calloc(q, sizeof(long long));
    knock_on(n, buffer, q, start, delay, late, total);
    for (int k = 0; k < q; k++) printf("%lld %lld\n", late[k], total[k]);
    return 0;
}
