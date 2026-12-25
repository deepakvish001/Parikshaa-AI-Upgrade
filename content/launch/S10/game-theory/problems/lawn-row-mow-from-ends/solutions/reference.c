#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i]: minutes for patch i. Return the number of stretches the starter loses. */
long long lost_stretches(int n, const int* a, long long p, long long q) {
    long long* s = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) s[i + 1] = s[i] + a[i];
    int w = n + 1;
    int* col = (int*)calloc((size_t)(n + 2) * w, sizeof(int));
    col[(size_t)n * w + n] = 1;
    long long total = 0;
    int lo = n + 1, hi = n + 1;
    int* cnt = (int*)calloc(n + 2, sizeof(int));
    for (int i = n - 1; i >= 0; i--) {
        while (lo > i + 1 && s[lo - 1] >= s[i] + p) lo--;
        while (hi > i + 1 && s[hi - 1] > s[i] + q) hi--;
        int* row = col + (size_t)i * w;
        int* below = row + w;
        int* near = col + (size_t)lo * w;
        int* far = col + (size_t)hi * w;
        row[i] = 1;
        cnt[i] = 0;
        cnt[i + 1] = 1;
        int x = i, y = i;
        for (int j = i + 1; j <= n; j++) {
            while (x < j && s[x] < s[j] - q) x++;
            while (s[y] <= s[j] - p) y++;
            int lost = (near[j] > far[j] || cnt[y] > cnt[x]) ? 0 : 1;
            total += lost;
            cnt[j + 1] = cnt[j] + lost;
            row[j] = below[j] + lost;
        }
    }
    free(s);
    free(col);
    free(cnt);
    return total;
}

int main(void) {
    int n;
    long long p, q;
    if (scanf("%d %lld %lld", &n, &p, &q) != 3) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", lost_stretches(n, a, p, q));
    free(a);
    return 0;
}
