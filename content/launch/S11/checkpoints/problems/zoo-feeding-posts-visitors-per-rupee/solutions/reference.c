#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write p and q in lowest terms. */
void best_ratio(int n, int w, const int* s, const int* c, long long* p_out, long long* q_out) {
    long long p = 0, q = 1;
    long long* best = (long long*)calloc(n + 1, sizeof(long long));
    long long* seen = (long long*)calloc(n + 1, sizeof(long long));
    long long* paid = (long long*)calloc(n + 1, sizeof(long long));
    int* window = (int*)calloc(n + 1, sizeof(int));
    while (1) {
        int head = 0, tail = 1;
        window[0] = 0;
        for (int i = 1; i <= n; i++) {
            if (window[head] < i - w) head++;
            int j = window[head];
            best[i] = best[j] + s[i - 1] * q - p * c[i - 1];
            seen[i] = seen[j] + s[i - 1];
            paid[i] = paid[j] + c[i - 1];
            while (tail > head && best[window[tail - 1]] <= best[i]) tail--;
            window[tail++] = i;
        }
        int end = n - w + 1;
        for (int i = end; i <= n; i++)
            if (best[i] > best[end]) end = i;
        if (best[end] <= 0) break;
        long long a = seen[end], b = paid[end];
        while (b) {
            long long t = a % b;
            a = b;
            b = t;
        }
        p = seen[end] / a;
        q = paid[end] / a;
    }
    *p_out = p;
    *q_out = q;
    free(best); free(seen); free(paid); free(window);
}

int main(void) {
    int n, w;
    if (scanf("%d %d", &n, &w) != 2) return 0;
    int* s = (int*)malloc(n * sizeof(int));
    int* c = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &s[i]);
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    long long p, q;
    best_ratio(n, w, s, c, &p, &q);
    printf("%lld %lld\n", p, q);
    free(s); free(c);
    return 0;
}
