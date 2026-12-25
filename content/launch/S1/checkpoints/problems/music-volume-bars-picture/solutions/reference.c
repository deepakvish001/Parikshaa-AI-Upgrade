#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) {
        int h;
        scanf("%d", &h);
        if (h == 0) putchar('-');
        for (int j = 0; j < h; j++) putchar('#');
        putchar('\n');
    }
    return 0;
}
