#include <stdio.h>

int main(void) {
    long long a, b;
    char op;
    if (scanf("%lld %c %lld", &a, &op, &b) != 3) return 0;   /* the 2 numbers and the operator are already read */

    /* yahan likho: switch on op; for / and %, print ERROR when b is 0; otherwise print the result */

    return 0;
}
