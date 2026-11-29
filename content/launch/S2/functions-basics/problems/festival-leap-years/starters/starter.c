#include <stdio.h>
#include <stdbool.h>

/* Return true if y is a leap year, else false.
   Divisible by 4, except centuries, except multiples of 400. */
bool is_leap(int y) {
    /* TODO: your code here */
    return false;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int y;
        scanf("%d", &y);
        if (is_leap(y)) printf("YES\n");
        else printf("NO\n");
    }
    return 0;
}
