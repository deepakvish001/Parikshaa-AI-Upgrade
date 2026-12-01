#include <stdio.h>

static long long v[100000], r[100000];

/* Read numbers into v until the 0 marker. Returns how many were stored. */
int read_until_zero(long long *v) {
    int k = 0;
    long long x;
    while (scanf("%lld", &x) == 1 && x != 0) {
        v[k] = x;
        k++;
    }
    return k;
}

/* Fill r with the k values of v, from the last to the first. */
void reversed_list(const long long *v, int k, long long *r) {
    int j = 0;
    for (int i = k - 1; i >= 0; i--) {
        r[j] = v[i];
        j++;
    }
}

int main(void) {
    int k = read_until_zero(v);
    reversed_list(v, k, r);
    printf("%d\n", k);
    for (int i = 0; i < k; i++) {
        if (i > 0) putchar(' ');
        printf("%lld", r[i]);
    }
    putchar('\n');
    return 0;
}
