#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* h holds n heights. Return the number of bricks. */
long long min_bricks(int n, long long up, long long down, const long long* h) {
    long long* b = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) b[i] = h[i];
    for (int i = 1; i < n; i++)
        if (b[i - 1] - down > b[i]) b[i] = b[i - 1] - down;
    for (int i = n - 2; i >= 0; i--)
        if (b[i + 1] - up > b[i]) b[i] = b[i + 1] - up;
    long long total = 0;
    for (int i = 0; i < n; i++) total += b[i] - h[i];
    free(b);
    return total;
}

int main(void) {
    int n;
    long long up, down;
    if (scanf("%d %lld %lld", &n, &up, &down) != 3) return 0;
    long long* h = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &h[i]);
    printf("%lld\n", min_bricks(n, up, down, h));
    free(h);
    return 0;
}
