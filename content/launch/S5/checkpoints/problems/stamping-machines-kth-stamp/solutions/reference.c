#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long time, wait; int who, grow; } Stamp;

static int earlier(Stamp a, Stamp b) {
    return a.time < b.time || (a.time == b.time && a.who < b.who);
}

static void sift_down(Stamp* h, int n, int i) {
    for (;;) {
        int c = 2 * i + 1;
        if (c >= n) return;
        if (c + 1 < n && earlier(h[c + 1], h[c])) c++;
        if (!earlier(h[c], h[i])) return;
        Stamp t = h[i];
        h[i] = h[c];
        h[c] = t;
        i = c;
    }
}

/* m holds a, d, g for each machine. Returns the machine and writes the second. */
int kth_stamp(int k, int n, const int* m, long long* second) {
    Stamp* h = (Stamp*)malloc(n * sizeof(Stamp));
    for (int i = 0; i < n; i++) {
        Stamp s = {m[3 * i], m[3 * i + 1], i + 1, m[3 * i + 2]};
        h[i] = s;
    }
    for (int i = n / 2 - 1; i >= 0; i--) sift_down(h, n, i);
    int who = 0;
    for (int step = 0; step < k; step++) {
        *second = h[0].time;
        who = h[0].who;
        h[0].time += h[0].wait;
        h[0].wait += h[0].grow;
        sift_down(h, n, 0);
    }
    free(h);
    return who;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* m = (int*)malloc(3 * n * sizeof(int));
    for (int i = 0; i < 3 * n; i++) scanf("%d", &m[i]);
    long long second;
    int who = kth_stamp(k, n, m, &second);
    printf("%lld %d\n", second, who);
    free(m);
    return 0;
}
