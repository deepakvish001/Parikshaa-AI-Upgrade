#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* The largest total of bricks with strictly rising heat. */
long long most_bricks(int n, const int* h, const int* b) {
    static long long best[2005];
    long long top = 0;
    for (int i = 0; i < n; i++) {
        best[i] = b[i];
        for (int j = 0; j < i; j++)
            if (h[j] < h[i] && best[j] + b[i] > best[i]) best[i] = best[j] + b[i];
        if (best[i] > top) top = best[i];
    }
    return top;
}

int main(void) {
    int n;
    static int h[2005], b[2005];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    for (int i = 0; i < n; i++) scanf("%d", &b[i]);
    printf("%lld\n", most_bricks(n, h, b));
    return 0;
}
