#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int by_value(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

long long last_minute(int n, int L, int k, const int* p) {
    int* stops = (int*)malloc(n * sizeof(int));
    int* place = (int*)malloc(n * sizeof(int));
    int* many = (int*)calloc(n, sizeof(int));
    memcpy(stops, p, n * sizeof(int));
    qsort(stops, n, sizeof(int), by_value);
    int size = 0;
    for (int i = 0; i < n; i++) {
        if (size == 0 || place[size - 1] != stops[i]) place[size++] = stops[i];
        many[size - 1]++;
    }
    long long low = n - 1, high = stops[n - 1] + 1LL * n * L;
    while (low < high) {
        long long mid = (low + high) / 2, extra = 0;
        for (int i = 0; i < size; i++) {
            long long room = mid >= place[i] ? (mid - place[i]) / L + 1 : 0;
            if (many[i] > room) extra += many[i] - room;
        }
        if (extra <= k) high = mid;
        else low = mid + 1;
    }
    free(stops);
    free(place);
    free(many);
    return low;
}

int main(void) {
    int n, L, k;
    if (scanf("%d %d %d", &n, &L, &k) != 3) return 0;
    int* p = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    printf("%lld\n", last_minute(n, L, k, p));
    return 0;
}
