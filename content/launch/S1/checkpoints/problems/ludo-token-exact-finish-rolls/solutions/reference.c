#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int pos = 0;
    for (int i = 0; i < n; i++) {
        int r;
        scanf("%d", &r);
        if (pos + r <= 30) pos += r;
    }
    printf("%d\n", pos);
    return 0;
}
