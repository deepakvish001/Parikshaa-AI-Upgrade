#include <stdio.h>
#include <stdlib.h>

/* C has no deque: 1 array of 2q + 1 ints, the sequence in buf[head .. tail), starting empty in
   the middle. At most q pushes happen on each side, so the indices never leave the array. */
static char *in;
static size_t pos, size;

static void skip_spaces(void) {
    while (pos < size && (in[pos] == ' ' || in[pos] == '\n' || in[pos] == '\r')) pos++;
}

static int next_int(void) {
    skip_spaces();
    int value = 0;
    while (pos < size && in[pos] >= '0' && in[pos] <= '9') value = value * 10 + (in[pos++] - '0');
    return value;
}

int main(void) {
    size_t cap = 1 << 20;
    in = malloc(cap);
    size_t got;
    while ((got = fread(in + size, 1, cap - size, stdin)) > 0) {
        size += got;
        if (size == cap) {
            cap *= 2;
            in = realloc(in, cap);
        }
    }
    int q = next_int();
    int *buf = malloc(sizeof(int) * (size_t)(2 * q + 1));
    int head = q, tail = q;
    char *out = malloc((size_t)q * 11 + 1);
    size_t len = 0;
    for (int k = 0; k < q; k++) {
        skip_spaces();
        char a = in[pos], b = in[pos + 1];
        while (pos < size && in[pos] > ' ') pos++;
        if (a == 'p' && b == 'f') buf[--head] = next_int();
        else if (a == 'p') buf[tail++] = next_int();
        else if (a == 'g') len += (size_t)sprintf(out + len, "%d\n", buf[head + next_int() - 1]);
        else if (b == 'f') head++;
        else tail--;
    }
    fwrite(out, 1, len, stdout);
    return 0;
}
