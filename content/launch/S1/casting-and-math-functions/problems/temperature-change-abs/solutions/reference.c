#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int m, e;
    if (scanf("%d %d", &m, &e) != 2) return 0;
    int change = abs(e - m);         /* the size of the change, with no sign */
    int low = m < e ? m : e;         /* C has no min for int, so this short form picks the smaller one */
    printf("%d %d\n", change, low);
    return 0;
}
