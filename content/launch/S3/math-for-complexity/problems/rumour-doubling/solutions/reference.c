#include <stdio.h>

/* 2^k for k up to 62 fits in long long. */
long long people_on_day(int k) {
    long long count = 1;
    for (int day = 0; day < k; day++) count = count * 2;
    return count;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int i = 0; i < t; i++) {
        int k;
        scanf("%d", &k);
        printf("%lld\n", people_on_day(k));
    }
    return 0;
}
