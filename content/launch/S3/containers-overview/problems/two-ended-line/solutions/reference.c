#include <stdio.h>
#include <stdlib.h>

/* A ring buffer by hand: head is the index of the front item, size is the count.
   Front and back moves are O(1), the same idea ArrayDeque uses inside Java. */
int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int cap = q + 1;
    int *buf = malloc(sizeof(int) * cap);
    char *out = malloc((size_t)q * 12 + 16);
    size_t len = 0;
    int head = 0, size = 0;
    char op[4];
    for (int i = 0; i < q; i++) {
        if (scanf("%3s", op) != 1) return 0;
        if (op[0] == 'p') {
            int x;
            if (scanf("%d", &x) != 1) return 0;
            if (op[1] == 'f') {
                head = (head - 1 + cap) % cap;
                buf[head] = x;
            } else {
                buf[(head + size) % cap] = x;
            }
            size++;
        } else if (size == 0) {
            len += sprintf(out + len, "EMPTY\n");
        } else if (op[1] == 'f') {
            len += sprintf(out + len, "%d\n", buf[head]);
            head = (head + 1) % cap;
            size--;
        } else {
            len += sprintf(out + len, "%d\n", buf[(head + size - 1) % cap]);
            size--;
        }
    }
    fwrite(out, 1, len, stdout);
    free(buf);
    free(out);
    return 0;
}
