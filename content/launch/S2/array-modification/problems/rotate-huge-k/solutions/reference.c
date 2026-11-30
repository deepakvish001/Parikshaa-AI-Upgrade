#include <stdio.h>

static int a[100000];

/* Reverse boxes lo to hi of a in place, with two indexes walking inwards. */
void reverse_range(int *a, int lo, int hi) {
    while (lo < hi) {
        int tmp = a[lo];
        a[lo] = a[hi];
        a[hi] = tmp;
        lo++;
        hi--;
    }
}

/* Turn a by k steps to the left (d = 'L') or to the right (d = 'R'), in place. */
void rotate_huge(int *a, int n, long long k, char d) {
    int s = (int)(k % n);
    if (d == 'R') {
        s = (n - s) % n;
    }
    reverse_range(a, 0, s - 1);
    reverse_range(a, s, n - 1);
    reverse_range(a, 0, n - 1);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        long long k;
        char d;
        scanf("%d %lld %c", &n, &k, &d);
        for (int i = 0; i < n; i++) scanf("%d", &a[i]);
        rotate_huge(a, n, k, d);
        for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", a[i]);
        printf("\n");
    }
    return 0;
}
