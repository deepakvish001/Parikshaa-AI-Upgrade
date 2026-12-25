#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i] is the number of flowers in bed i. Returns the count and writes the smallest number. */
int winning_plucks(int k, const int* a, int n, int* smallest) {
    long long m = k + 1LL, total = 0, least = 0;
    for (int i = 0; i < n; i++) total ^= a[i] % m;
    int cnt = 0;
    for (int i = 0; i < n; i++) {
        long long g = a[i] % m, t = g ^ total;
        if (total == 0 || t > k) continue;
        long long r = t < g ? g - t : g + m - t;
        if (r > a[i]) continue;
        cnt++;
        if (least == 0 || r < least) least = r;
    }
    *smallest = (int)least;
    return cnt;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int least;
    int cnt = winning_plucks(k, a, n, &least);
    printf("%d %d\n", cnt, least);
    free(a);
    return 0;
}
