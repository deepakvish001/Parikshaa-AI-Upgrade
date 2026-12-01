#include <stdio.h>
#include <string.h>

/* One letter names the class. G only ever starts GN. */
const char *class_name(char letter) {
    if (letter == 'S') return "SLEEPER";
    if (letter == 'B') return "AC3";
    if (letter == 'A') return "AC2";
    if (letter == 'H') return "FIRST";
    return "GENERAL";
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char code[8];
    while (t--) {
        scanf("%7s", code);
        int start = (code[0] == 'G') ? 2 : 1;
        int num = 0;
        int len = (int)strlen(code);
        for (int i = start; i < len; i++) num = num * 10 + (code[i] - '0');
        printf("%s %d\n", class_name(code[0]), num);
    }
    return 0;
}
