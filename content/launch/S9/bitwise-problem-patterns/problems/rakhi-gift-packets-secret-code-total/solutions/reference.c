#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i] is the old number of packet i + 1. Return the count of codes and write the smallest (or -1). */
long long secret_codes(int n, long long S, const int* a, long long* smallest_code) {
    static long long ways_a[80001], ways_b[80001], small_a[80001], small_b[80001];
    static int live_a[80001], live_b[80001];
    long long *ways = ways_a, *next_ways = ways_b, *smallest = small_a, *next_smallest = small_b;
    int *live = live_a, *next_live = live_b;
    int column[30] = {0};
    for (int i = 0; i < n; i++)
        for (int b = 0; b < 30; b++) column[b] += (a[i] >> b) & 1;
    int size = 1;
    ways[0] = 1;
    for (int b = 0; b < 30; b++) {
        int want = (S >> b) & 1;
        int next_size = 0;
        for (int i = 0; i < size; i++) {
            int carry = live[i];
            for (int one = 0; one < 2; one++) {
                int total = carry + (one ? n - column[b] : column[b]);
                if ((total & 1) != want) continue;
                int key = total >> 1;
                long long code = smallest[carry] | ((long long)one << b);
                if (next_ways[key] == 0) {
                    next_live[next_size++] = key;
                    next_smallest[key] = code;
                } else if (code < next_smallest[key]) {
                    next_smallest[key] = code;
                }
                next_ways[key] += ways[carry];
            }
            ways[carry] = 0;
        }
        long long* t = ways; ways = next_ways; next_ways = t;
        t = smallest; smallest = next_smallest; next_smallest = t;
        int* u = live; live = next_live; next_live = u;
        size = next_size;
    }
    long long last = S >> 30;
    if (last > n || ways[last] == 0) {
        *smallest_code = -1;
        return 0;
    }
    *smallest_code = smallest[last];
    return ways[last];
}

int main(void) {
    static int a[80000];
    int n;
    long long S, smallest;
    if (scanf("%d %lld", &n, &S) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    long long ways = secret_codes(n, S, a, &smallest);
    printf("%lld %lld\n", ways, smallest);
    return 0;
}
