#include <stdio.h>
#include <stdlib.h>

/* At most q entries are ever paid, so a plain array of q slots is enough for a deque that
   only grows at the back: the screen is book[head .. tail - 1]. pay writes at tail and, if the
   screen holds more than k entries, moves head right; undo moves tail left. sum is long long,
   because k * 10^9 can reach 2 * 10^14. */
int main(void) {
    int q, k;
    if (scanf("%d %d", &q, &k) != 2) return 0;
    long long *book = malloc((size_t)q * sizeof(long long));
    int head = 0, tail = 0;
    long long sum = 0;
    char *out = malloc((size_t)q * 17 + 1);
    size_t len = 0;
    char op[8];
    for (int i = 0; i < q; i++) {
        if (scanf("%7s", op) != 1) return 0;
        if (op[0] == 'p') {
            long long x;
            if (scanf("%lld", &x) != 1) return 0;
            book[tail++] = x;
            sum += x;
            if (tail - head > k) sum -= book[head++];
        } else if (op[0] == 'u') {
            if (tail > head) sum -= book[--tail];
        } else {
            len += sprintf(out + len, "%lld\n", sum);
        }
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(book);
    return 0;
}
