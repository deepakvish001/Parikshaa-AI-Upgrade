#include <ctype.h>
#include <stdio.h>

int compareNames(const char *a, const char *b, int *same) {
    int i = 0;
    while (a[i] != '\0' && a[i] == b[i]) i++;
    *same = i;
    int x = (unsigned char)a[i];
    int y = (unsigned char)b[i];
    if (x < y) return -1;
    if (x > y) return 1;
    return 0;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        char a[64], b[64];
        if (scanf("%60s %60s", a, b) != 2) break;
        int same = -1;
        int order = compareNames(a, b, &same);
        printf("%d %d\n", order, same);
    }
    return 0;
}
