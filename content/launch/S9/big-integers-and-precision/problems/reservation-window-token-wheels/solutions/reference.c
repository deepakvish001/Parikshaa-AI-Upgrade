#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* k holds the decimal digits of the number of presses. Change now to the wheels after k presses. */
void after_presses(int n, const long long* size, long long* now, const char* k) {
    const long long BASE = 1000000000LL;
    int length = (int)strlen(k);
    long long* big = (long long*)calloc(length / 9 + 4, sizeof(long long));
    int used = 0;
    for (int end = length; end > 0; end -= 9) {
        int start = end > 9 ? end - 9 : 0;
        long long part = 0;
        for (int p = start; p < end; p++) part = part * 10 + (k[p] - '0');
        big[used++] = part;
    }
    for (int i = n - 1; i >= 0; i--) {
        long long add = now[i];
        for (int j = 0; add > 0; j++) {
            if (j == used) big[used++] = 0;
            add += big[j];
            big[j] = add % BASE;
            add /= BASE;
        }
        long long rem = 0;
        for (int j = used - 1; j >= 0; j--) {
            long long cur = rem * BASE + big[j];
            big[j] = cur / size[i];
            rem = cur % size[i];
        }
        while (used > 0 && big[used - 1] == 0) used--;
        now[i] = rem;
    }
    free(big);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* size = (long long*)malloc(n * sizeof(long long));
    long long* now = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &size[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &now[i]);
    static char k[20010];
    scanf("%20005s", k);
    after_presses(n, size, now, k);
    for (int i = 0; i < n; i++) printf("%lld%c", now[i], i + 1 < n ? ' ' : '\n');
    free(size);
    free(now);
    return 0;
}
