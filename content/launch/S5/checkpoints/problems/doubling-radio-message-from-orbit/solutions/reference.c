#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the letter at position m of the message after k rounds. */
char signal_letter(int k, int m) {
    int flipped = 0;
    while (1) {
        int middle = 1 << (k - 1);
        if (m == middle) break;
        if (m > middle) {
            m -= middle;
            flipped = !flipped;
        }
        k--;
    }
    char letter = (char)('a' + k - 1);
    return flipped ? (char)(letter - 'a' + 'A') : letter;
}

int main(void) {
    int k, m;
    if (scanf("%d %d", &k, &m) != 2) return 0;
    printf("%c\n", signal_letter(k, m));
    return 0;
}
