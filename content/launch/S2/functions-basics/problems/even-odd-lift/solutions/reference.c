#include <stdio.h>
#include <stdbool.h>

/* Even means the remainder by 2 is 0. Compare with 0, never with 1:
   in C -3 % 2 is -1, but -4 % 2 is still 0. */
bool is_even(long long n) {
    return n % 2 == 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long floor_no;
        scanf("%lld", &floor_no);
        puts(is_even(floor_no) ? "EVEN" : "ODD");
    }
    return 0;
}
