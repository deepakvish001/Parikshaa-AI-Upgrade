#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int b, m;
        scanf("%d %d", &b, &m);
        if (m > b) printf("CHANGE %d\n", m - b);
        else if (m < b) printf("SHORT %d\n", b - m);
        else printf("EXACT\n");
    }
    return 0;
}
