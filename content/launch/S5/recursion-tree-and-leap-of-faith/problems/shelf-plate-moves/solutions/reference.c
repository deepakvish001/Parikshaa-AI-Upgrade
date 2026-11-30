#include <stdio.h>

/* All moves of one test are written into this buffer (at most 32767 lines of 16 characters). */
static char moves[32768 * 20];
static int len = 0;

int move_plates(int n, char src, char dst, char via) {
    /* Base case: a single plate goes straight from src to dst. */
    if (n == 1) {
        len += sprintf(moves + len, "plate 1: %c -> %c\n", src, dst);
        return 1;
    }
    /* Leap of faith: move_plates(n - 1, ...) moves the n - 1 smaller plates correctly. */
    int first = move_plates(n - 1, src, via, dst);
    len += sprintf(moves + len, "plate %d: %c -> %c\n", n, src, dst);
    int second = move_plates(n - 1, via, dst, src);
    return first + 1 + second;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        char src, dst;
        scanf("%d %c %c", &n, &src, &dst);
        char via = (char)('A' + 'B' + 'C' - src - dst);
        len = 0;
        int count = move_plates(n, src, dst, via);
        printf("%d\n", count);
        fwrite(moves, 1, len, stdout);
    }
    return 0;
}
