#include <stdio.h>

static int a[100000];

/* Turn a by k steps, to the left if d == 'L' and to the right if d == 'R', in place.
   k can be as big as 10^18, so it is a long long. Change the array a itself. */
void rotate_huge(int *a, int n, long long k, char d) {
    /* TODO: your code here */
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
