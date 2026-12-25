#include <stdio.h>
#include <string.h>

int route_line(char *out, int size, int seat, const char *name, int k, char *stop[]) {
    int need = snprintf(out, (size_t)size, "%02d %s:", seat, name);
    for (int i = 0; i < k; i++) {
        int room = need < size ? size - need : 0;
        int piece = 1 + (int)strlen(stop[i]);
        if (piece < room)
            snprintf(out + need, (size_t)room, "%c%s", i == 0 ? ' ' : '>', stop[i]);
        need += piece;
    }
    return need;
}

static char pool[2000000];
static char *stop[400001];
static char out[100016];

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        int size, seat, k;
        char name[24];
        if (scanf("%d %d %d %20s", &size, &seat, &k, name) != 4) break;
        char *next = pool;
        for (int i = 0; i < k; i++) {
            if (scanf("%10s", next) != 1) return 0;
            stop[i] = next;
            next += strlen(next) + 1;
        }
        memset(out, '#', (size_t)size + 8);
        int need = route_line(out, size, seat, name, k, stop);
        int fine = memchr(out, '\0', (size_t)size) != NULL;
        for (int i = size; i < size + 8; i++)
            if (out[i] != '#') fine = 0;
        if (fine)
            printf("%d [%s] %s\n", need, out, need < size ? "full" : "cut");
        else
            printf("overflow\n");
    }
    return 0;
}
