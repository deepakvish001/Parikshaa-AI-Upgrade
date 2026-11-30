#include <stdio.h>

/* Steps forward from a to b on a circle of 26 letters; + 26 keeps the difference from going negative. */
int forward_distance(char a, char b) {
    int pa = a - 'a';
    int pb = b - 'a';
    return (pb - pa + 26) % 26;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int k = 0; k < t; k++) {
        char a, b;
        if (scanf(" %c %c", &a, &b) != 2) return 0;
        printf("%d\n", forward_distance(a, b));
    }
    return 0;
}
