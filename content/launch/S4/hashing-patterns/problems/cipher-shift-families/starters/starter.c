#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char w[32];
    int families = 0, largest = 0;
    for (int i = 0; i < n; i++) {
        scanf("%31s", w);
        /* TODO: group the words into shift families */
    }
    printf("%d %d\n", families, largest);
    return 0;
}
