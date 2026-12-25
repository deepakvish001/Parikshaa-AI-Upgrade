#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long common_kinds(int n, int k, const int* a) {
    int* from = (int*)calloc(n + 2, sizeof(int));
    int* next_free = (int*)calloc(n + 2, sizeof(int));
    int* spots = (int*)malloc(n * sizeof(int));
    int* left = (int*)malloc(n * sizeof(int));
    int* right = (int*)malloc(n * sizeof(int));
    int* seen = (int*)calloc(n * k + 2, sizeof(int)); /* seen[n + v]: how many earlier prefix sums are v */
    for (int i = 0; i < n; i++) from[a[i] + 1]++;
    for (int kind = 1; kind <= n + 1; kind++) from[kind] += from[kind - 1];
    for (int kind = 0; kind <= n + 1; kind++) next_free[kind] = from[kind];
    for (int i = 1; i <= n; i++) spots[next_free[a[i - 1]]++] = i;
    long long total = 0;
    for (int kind = 1; kind <= n; kind++) {
        int start = from[kind], end = from[kind + 1], reach = 0;
        for (int t = start; t < end; t++) {
            reach = (spots[t] > reach + 1 ? spots[t] : reach + 1) + k - 1;
            right[t] = reach;
        }
        reach = n + 1;
        for (int t = end - 1; t >= start; t--) {
            reach = (spots[t] < reach - 1 ? spots[t] : reach - 1) - (k - 1);
            left[t] = reach - 1;
        }
        for (int t = start; t < end;) {
            int lo = left[t] > 1 ? left[t] : 1, hi = right[t];
            for (t++; t < end && left[t] <= hi; t++) hi = right[t];
            if (hi > n) hi = n;
            int at = n, low = n, high = n;
            long long below = 1, part = 0; /* below: earlier sums that are not larger than this one */
            seen[at] = 1;
            for (int i = lo; i <= hi; i++) {
                if (a[i - 1] == kind) {
                    for (int step = 1; step < k; step++) below += seen[++at];
                    if (at > high) high = at;
                } else {
                    below -= seen[at--];
                    if (at < low) low = at;
                }
                part += below;
                seen[at]++;
                below++;
            }
            memset(seen + low, 0, (high - low + 1) * sizeof(int));
            total += part;
        }
    }
    free(from);
    free(next_free);
    free(spots);
    free(left);
    free(right);
    free(seen);
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", common_kinds(n, k, a));
    free(a);
    return 0;
}
