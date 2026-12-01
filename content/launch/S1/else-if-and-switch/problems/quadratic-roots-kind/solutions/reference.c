#include <stdio.h>

int main(void) {
    long long a, b, c;
    if (scanf("%lld %lld %lld", &a, &b, &c) != 3) return 0;
    long long disc = b * b - 4 * a * c;
    if (disc > 0) {
        printf("TWO\n");
    } else if (disc == 0) {
        printf("ONE\n");
    } else {
        printf("NONE\n");
    }
    return 0;
}
