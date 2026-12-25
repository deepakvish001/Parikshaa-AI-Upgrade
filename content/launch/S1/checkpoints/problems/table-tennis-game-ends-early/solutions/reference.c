#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int k, a = 0, b = 0;
    char word[256];
    if (scanf("%d %255s", &k, word) != 2) return 0;
    for (int i = 0; word[i] != '\0'; i++) {
        if (word[i] == 'A') a++;
        else b++;
        if ((a >= k || b >= k) && (a - b >= 2 || b - a >= 2)) break;
    }
    printf("%d %d\n", a, b);
    return 0;
}
