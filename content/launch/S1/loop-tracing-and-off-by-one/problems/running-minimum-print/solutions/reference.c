#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int low = 0;
    for (int i = 1; i <= n; i++) {
        int x;
        if (scanf("%d", &x) != 1) return 0;
        if (i == 1 || x < low) {         /* invariant: low is the smallest of the first i values */
            low = x;
        }
        printf("%d\n", low);
    }
    return 0;
}
