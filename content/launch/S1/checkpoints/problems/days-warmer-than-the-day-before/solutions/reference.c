#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int before, today, count = 0;
    scanf("%d", &before);
    for (int i = 1; i < n; i++) {
        scanf("%d", &today);
        if (today > before) count++;
        before = today;
    }
    printf("%d\n", count);
    return 0;
}
