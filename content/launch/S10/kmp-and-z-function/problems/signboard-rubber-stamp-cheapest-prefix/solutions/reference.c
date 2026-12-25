#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the smallest cost and writes the stamp length; 0 means everything is painted. */
long long cheapest_stamp(const char* s, int a, int b, int* length) {
    int n = strlen(s);
    int* z = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1, left = 0, right = 0; i < n; i++) {
        int k = 0;
        if (i < right) k = right - i < z[i - left] ? right - i : z[i - left];
        while (i + k < n && s[k] == s[i + k]) k++;
        z[i] = k;
        if (i + k > right) {
            left = i;
            right = i + k;
        }
    }
    z[0] = n;
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* link = (int*)malloc((n + 1) * sizeof(int));
    int* before = (int*)malloc((n + 1) * sizeof(int));
    int* after = (int*)malloc((n + 1) * sizeof(int));
    int* gaps = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i <= n; i++) {
        head[i] = -1;
        before[i] = i - 1;
        after[i] = i + 1;
    }
    for (int i = 0; i < n; i++) {
        link[i] = head[z[i]];
        head[z[i]] = i;
    }
    gaps[1] = n;
    long long wide = n, width = n;
    long long best = (long long)n * b;
    *length = 0;
    for (int size = 1; size <= n; size++) {
        wide -= gaps[size];
        width -= (long long)gaps[size] * size;
        for (int i = head[size - 1]; i >= 0; i = link[i]) {
            int p = before[i], q = after[i];
            int changed[3] = {i - p, q - i, q - p};
            for (int x = 0; x < 3; x++) {
                int gap = changed[x], sign = x == 2 ? 1 : -1;
                gaps[gap] += sign;
                if (gap > size) {
                    wide += sign;
                    width += (long long)sign * gap;
                }
            }
            after[p] = q;
            before[q] = p;
        }
        long long cost = (long long)a * size + b * (width - wide * size);
        if (cost < best) {
            best = cost;
            *length = size;
        }
    }
    free(z);
    free(head);
    free(link);
    free(before);
    free(after);
    free(gaps);
    return best;
}

int main(void) {
    static char s[300005];
    int n, a, b, length;
    if (scanf("%d %d %d %300000s", &n, &a, &b, s) != 4) return 0;
    long long best = cheapest_stamp(s, a, b, &length);
    printf("%lld %d\n", best, length);
    return 0;
}
