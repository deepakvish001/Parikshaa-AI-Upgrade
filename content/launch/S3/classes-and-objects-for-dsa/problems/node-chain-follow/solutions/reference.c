#include <stdio.h>
#include <stdlib.h>

/* One clue card: its number and the index of the next card (0 = the hunt ends). */
typedef struct {
    int value;
    int next;
} Node;

static char *buf;
static size_t pos, size;

static int next_int(void) {
    while (pos < size && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    int value = 0;
    while (pos < size && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
    return value;
}

int main(void) {
    size_t cap = 1 << 20;
    buf = malloc(cap);
    size_t got;
    while ((got = fread(buf + size, 1, cap - size, stdin)) > 0) {
        size += got;
        if (size == cap) {
            cap *= 2;
            buf = realloc(buf, cap);
        }
    }
    int n = next_int();
    int h = next_int();
    Node *nodes = malloc(sizeof(Node) * (size_t)(n + 1));
    for (int i = 1; i <= n; i++) {
        nodes[i].value = next_int();
        nodes[i].next = next_int();
    }
    char *out = malloc((size_t)n * 12 + 2);
    size_t len = 0;
    for (int cur = h; cur != 0; cur = nodes[cur].next) len += (size_t)sprintf(out + len, len > 0 ? " %d" : "%d", nodes[cur].value);
    out[len++] = '\n';
    fwrite(out, 1, len, stdout);
    free(out);
    free(nodes);
    free(buf);
    return 0;
}
