#include <stdio.h>

int main(void) {
    int a, b;
    if (scanf("%d %d", &a, &b) != 2) return 0;
    if (b != 0 && a % b == 0) {   /* the guard comes first: a % b runs only when b is not 0 */
        printf("YES\n");
    } else {
        printf("NO\n");
    }
    return 0;
}
