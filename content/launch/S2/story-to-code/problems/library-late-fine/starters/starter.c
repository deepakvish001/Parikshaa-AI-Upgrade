#include <stdio.h>

static long long days[20000], price[20000], fines[20000];

/* Return the fine of one return: d days late, a book that costs p. */
long long fine_of(long long d, long long p) {
    /* TODO: your code here */
    return 0;
}

/* Fill fines: box i gets the fine of return i. Tip: call fine_of. */
void late_fines(const long long *days, const long long *price, int q, long long *fines) {
    /* TODO: your code here */
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int i = 0; i < q; i++) scanf("%lld %lld", &days[i], &price[i]);
    late_fines(days, price, q, fines);
    for (int i = 0; i < q; i++) {
        if (i > 0) putchar(' ');
        printf("%lld", fines[i]);
    }
    putchar('\n');
    return 0;
}
