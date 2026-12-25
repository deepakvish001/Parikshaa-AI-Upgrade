#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int d, p;
    if (scanf("%d %d", &d, &p) != 2) return 0;
    int late = d > 7 ? d - 7 : 0;
    int fine = late * 3;
    if (fine > p) fine = p;
    printf("%d\n", fine);
    return 0;
}
