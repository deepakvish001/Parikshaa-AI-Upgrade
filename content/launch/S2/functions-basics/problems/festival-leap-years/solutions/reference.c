#include <stdio.h>
#include <stdbool.h>

/* Divisible by 4, except centuries, except multiples of 400. */
bool is_leap(int y) {
    bool by4 = y % 4 == 0;
    bool by100 = y % 100 == 0;
    bool by400 = y % 400 == 0;
    return (by4 && !by100) || by400;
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
