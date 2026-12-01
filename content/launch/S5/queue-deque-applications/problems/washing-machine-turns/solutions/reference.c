#include <stdio.h>
#include <stdlib.h>

/* Round robin on a queue of (student, minutes left), with time jumps over rounds where nobody finishes.
   The queue is two parallel rings: who[] and left[]. Times reach about 2 * 10^12, so they are long long. */
void finish_times(int n, const long long *p, long long s, long long *fin) {
    int cap = n + 1;
    int *who = (int *)malloc(sizeof(int) * cap);
    long long *left = (long long *)malloc(sizeof(long long) * cap);
    int head = 0, size = 0;
    for (int i = 0; i < n; i++) {
        who[size] = i;
        left[size] = p[i];
        size++;
    }
    long long t = 0;
    while (size > 0) {
        int m = size;
        /* k full rounds can be skipped: every student still needs more than k * s minutes after them. */
        long long k = -1;
        for (int r = 0; r < m; r++) {
            long long c = (left[(head + r) % cap] - 1) / s;
            if (k < 0 || c < k) k = c;
        }
        t += k * s * m;
        for (int r = 0; r < m; r++) {
            int i = who[head];
            long long l = left[head] - k * s;
            head = (head + 1) % cap;
            size--;
            long long use = l < s ? l : s;
            t += use;
            if (l == use) {
                fin[i] = t;
            } else {
                int at = (head + size) % cap;
                who[at] = i;
                left[at] = l - use;
                size++;
            }
        }
    }
    free(who);
    free(left);
}

int main(void) {
    int n;
    long long s;
    if (scanf("%d %lld", &n, &s) != 2) return 0;
    long long *p = (long long *)malloc(sizeof(long long) * n);
    long long *fin = (long long *)malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &p[i]);
    finish_times(n, p, s, fin);
    for (int i = 0; i < n; i++) printf("%lld\n", fin[i]);
    free(p);
    free(fin);
    return 0;
}
