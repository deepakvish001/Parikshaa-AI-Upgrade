#include <stdio.h>

int main(void) {
    int a, b, c;
    if (scanf("%d %d %d", &a, &b, &c) != 3) return 0;
    int best = a;           /* start with a real value, never with 0 */
    if (b > best) {
        best = b;
    }
    if (c > best) {         /* compare c with the best so far, not with a */
        best = c;
    }
    printf("%d\n", best);
    return 0;
}
