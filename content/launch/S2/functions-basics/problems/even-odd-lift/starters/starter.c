#include <stdio.h>
#include <stdbool.h>

/* Return true if n is even, false if n is odd. n can be negative. */
bool is_even(long long n) {
    /* TODO: your code here */
    return false;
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
