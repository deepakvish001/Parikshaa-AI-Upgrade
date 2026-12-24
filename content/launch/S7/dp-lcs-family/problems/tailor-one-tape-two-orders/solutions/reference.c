#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the tape into out, which has room for both orders and the ending zero. */
void one_tape(const char* a, const char* b, char* out) {
    int n = strlen(a), m = strlen(b), w = m + 1;
    int* need = (int*)malloc(sizeof(int) * (n + 1) * w);
    for (int j = 0; j <= m; j++) need[n * w + j] = m - j;
    for (int i = n - 1; i >= 0; i--) {
        need[i * w + m] = n - i;
        for (int j = m - 1; j >= 0; j--) {
            int down = need[(i + 1) * w + j], right = need[i * w + j + 1];
            if (a[i] == b[j]) need[i * w + j] = need[(i + 1) * w + j + 1] + 1;
            else need[i * w + j] = (down < right ? down : right) + 1;
        }
    }
    int i = 0, j = 0, len = 0;
    while (i < n && j < m) {
        char letter = b[j];
        if (a[i] == b[j]) {
            letter = a[i];
        } else {
            int down = need[(i + 1) * w + j], right = need[i * w + j + 1];
            if (down < right || (down == right && a[i] < b[j])) letter = a[i];
        }
        out[len++] = letter;
        if (a[i] == letter) {
            i++;
            if (b[j] == letter) j++;
        } else {
            j++;
        }
    }
    strcpy(out + len, a + i);
    strcat(out + len, b + j);
    free(need);
}

int main(void) {
    static char a[1100], b[1100], out[2200];
    if (scanf("%1099s %1099s", a, b) != 2) return 0;
    one_tape(a, b, out);
    printf("%s\n", out);
    return 0;
}
