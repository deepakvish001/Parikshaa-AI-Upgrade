#include <stdio.h>

/* Row i (1..n) is n - i spaces and then i '#'. Writes the whole picture into out. */
void staircase(int n, char *out) {
    int len = 0;
    for (int i = 1; i <= n; i++) {
        int gap = n - i;
        for (int k = 0; k < gap; k++) out[len++] = ' ';
        for (int k = 0; k < i; k++) out[len++] = '#';
        out[len++] = '\n';
    }
    out[len] = '\0';
}

int main(void) {
    static char out[1 << 20];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    staircase(n, out);
    fputs(out, stdout);
    return 0;
}
