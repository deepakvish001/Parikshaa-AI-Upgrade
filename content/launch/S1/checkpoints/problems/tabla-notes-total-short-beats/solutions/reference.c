#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int total = 0;
    for (int i = 0; i < n; i++) {
        char note;
        scanf(" %c", &note);
        switch (note) {
            case 'L': total += 8; break;
            case 'H': total += 4; break;
            case 'Q': total += 2; break;
            default: total += 1;
        }
    }
    printf("%d\n", total);
    return 0;
}
