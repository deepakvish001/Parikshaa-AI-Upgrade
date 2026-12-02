#include <stdio.h>

static long long a[200000];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    /* front = boxes taken from box 1, back = boxes taken from box n. */
    int front = 0, back = 0;
    long long fsum = 0, bsum = 0, best = 0;
    while (1) {
        if (fsum == bsum) best = fsum;
        if (front + back == n) break; /* every box is taken: the teams have met */
        if (fsum <= bsum) {
            fsum += a[front];
            front++;
        } else {
            back++;
            bsum += a[n - back];
        }
    }
    printf("%lld\n", best);
    return 0;
}
