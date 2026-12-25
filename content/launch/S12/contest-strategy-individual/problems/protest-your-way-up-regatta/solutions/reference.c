#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

static int at_most(const long long* a, int n, long long x) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] <= x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int fewest_protests(long long score, long long gain, int place, int n, const int* marks, const int* drops) {
    long long* top = (long long*)malloc(n * sizeof(long long));
    long long* low = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) {
        top[i] = marks[i];
        low[i] = marks[i] - drops[i];
    }
    qsort(top, n, sizeof(long long), by_value);
    qsort(low, n, sizeof(long long), by_value);
    int answer = -1;
    for (int k = 0; k <= n && answer < 0; k++) {
        long long mine = score + k * gain;
        int level = at_most(top, n, mine);
        int fixable = at_most(low, n, mine) - level;
        if (n - level - (fixable < k ? fixable : k) <= place - 1) answer = k;
    }
    free(top);
    free(low);
    return answer;
}

int main(void) {
    int n, place;
    long long score, gain;
    if (scanf("%d %lld %lld %d", &n, &score, &gain, &place) != 4) return 0;
    int* marks = (int*)malloc(n * sizeof(int));
    int* drops = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &marks[i], &drops[i]);
    printf("%d\n", fewest_protests(score, gain, place, n, marks, drops));
    return 0;
}
