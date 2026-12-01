#include <stdio.h>
#include <stdlib.h>

static long long w[100000];

static int cmp(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}

int main(void) {
    int n;
    long long cap;
    if (scanf("%d %lld", &n, &cap) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &w[i]);
    qsort(w, n, sizeof w[0], cmp);
    /* l is the lightest person still on the ghat, r the heaviest. The heaviest always gets a boat
       now; the lightest joins if the 2 fit together. */
    int l = 0, r = n - 1;
    long long boats = 0;
    while (l <= r) {
        if (l < r && w[l] + w[r] <= cap) {
            l++;
        }
        r--;
        boats++;
    }
    printf("%lld\n", boats);
    return 0;
}
