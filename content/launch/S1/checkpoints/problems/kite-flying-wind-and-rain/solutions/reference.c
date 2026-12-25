#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int w, low, high, rain;
    if (scanf("%d %d %d %d", &w, &low, &high, &rain) != 4) return 0;
    printf("%s\n", (w >= low && w <= high && rain == 0) ? "YES" : "NO");
    return 0;
}
