#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Count the cuts of a into safe groups, modulo 1000000007. */
long long count_plans(int n, const int* a) {
    const long long mod = 1000000007;
    long long* prefix = (long long*)calloc(n + 1, sizeof(long long));
    int* index = (int*)calloc(n + 1, sizeof(int));
    int* before = (int*)calloc(n + 1, sizeof(int));
    long long* sum = (long long*)calloc(n + 1, sizeof(long long));
    long long* group = (long long*)calloc(n + 1, sizeof(long long));
    prefix[0] = 1;
    int size = 0;
    long long way = 1;
    for (int r = 1; r <= n; r++) {
        int x = a[r - 1];
        while (size > 0 && a[index[size - 1] - 1] < x) size--;
        long long total = way, same = way;
        int heavier = 0;
        if (size > 0) {
            total = (sum[size - 1] + way) % mod;
            if (a[index[size - 1] - 1] == x) {
                same = (group[size - 1] + way) % mod;
                heavier = before[size - 1];
            } else {
                heavier = index[size - 1];
            }
        }
        index[size] = r;
        sum[size] = total;
        group[size] = same;
        before[size] = heavier;
        size++;
        long long ends = prefix[r - 1] - (heavier > 0 ? prefix[heavier - 1] : 0);
        way = ((ends + total - same) % mod + mod) % mod;
        prefix[r] = (prefix[r - 1] + way) % mod;
    }
    free(prefix);
    free(index);
    free(before);
    free(sum);
    free(group);
    return way;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", count_plans(n, a));
    free(a);
    return 0;
}
