#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long cheap_stretches(int n, long long e, const int* w) {
    static int number[100001];
    static long long total[100001];
    int size = 100000, left = 0;
    long long effort = 0, good = 0;
    for (int right = 0; right < n; right++) {
        int v = w[right], lighter_or_same = 0;
        for (int i = v; i; i &= i - 1) lighter_or_same += number[i];
        effort += (long long)v * (right - left - lighter_or_same);
        for (int i = v; i <= size; i += i & -i) { number[i]++; total[i] += v; }
        while (effort > e) {
            int u = w[left];
            for (int i = u; i <= size; i += i & -i) { number[i]--; total[i] -= u; }
            for (int i = u - 1; i; i &= i - 1) effort -= total[i];
            left++;
        }
        good += right - left + 1;
    }
    return good;
}

int main(void) {
    int n;
    long long e;
    if (scanf("%d %lld", &n, &e) != 2) return 0;
    int* w = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    printf("%lld\n", cheap_stretches(n, e, w));
    free(w);
    return 0;
}
