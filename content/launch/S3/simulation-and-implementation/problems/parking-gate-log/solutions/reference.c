#include <stdio.h>
#include <stdlib.h>

/* Follow the register line by line; a freed space goes to the front of the waiting line. */
enum { WAITING = 1, PARKED = 2, GONE = 3 };

int main(void) {
    int c, q;
    if (scanf("%d %d", &c, &q) != 2) return 0;
    long long *got = malloc(sizeof(long long) * (q + 1));
    int *state = malloc(sizeof(int) * (q + 1));
    int *line = malloc(sizeof(int) * (q + 1));
    int head = 0, tail = 0, cars = 0, freeSpaces = c;
    for (int i = 0; i < q; i++) {
        char type[2];
        if (scanf("%1s", type) != 1) return 0;
        if (type[0] == 'A') {
            long long t;
            if (scanf("%lld", &t) != 1) return 0;
            int x = ++cars;
            got[x] = -1;
            state[x] = WAITING;
            if (freeSpaces > 0) {
                freeSpaces--;
                state[x] = PARKED;
                got[x] = t;
            } else {
                line[tail++] = x;
            }
        } else {
            int x;
            long long t;
            if (scanf("%d %lld", &x, &t) != 2) return 0;
            if (state[x] == WAITING) {
                state[x] = GONE;
                continue;
            }
            state[x] = GONE;
            while (head < tail && state[line[head]] == GONE) head++;
            if (head < tail) {
                int y = line[head++];
                state[y] = PARKED;
                got[y] = t;
            } else {
                freeSpaces++;
            }
        }
    }
    char *out = malloc((size_t)cars * 12 + 1);
    size_t pos = 0;
    for (int x = 1; x <= cars; x++) pos += sprintf(out + pos, "%lld\n", got[x]);
    fwrite(out, 1, pos, stdout);
    return 0;
}
