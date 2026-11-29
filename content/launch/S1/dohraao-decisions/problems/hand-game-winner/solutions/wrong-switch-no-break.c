#include <stdio.h>

int main(void) {
    char a, b;
    if (scanf(" %c %c", &a, &b) != 2) return 0;
    const char *ans = "DRAW";
    if (a != b) {
        switch (a) {               /* no break: every case below the matching one also runs */
            case 'R': ans = (b == 'S') ? "FIRST" : "SECOND";
            case 'P': ans = (b == 'R') ? "FIRST" : "SECOND";
            case 'S': ans = (b == 'P') ? "FIRST" : "SECOND";
        }
    }
    printf("%s\n", ans);
    return 0;
}
