#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    /* your own fields */
} TicketLine;

void line_init(TicketLine* t) {
    (void)t;
}

long long line_join(TicketLine* t, const char* name, long long k) {
    return 0;
}

/* Writes the last served family into out; out stays "" if there are fewer than k people. */
void line_serve(TicketLine* t, long long k, char* out) {
    out[0] = 0;
}

long long line_quit(TicketLine* t, long long k) {
    return 0;
}

void line_turn(TicketLine* t, char* out) {
    out[0] = 0;
}

void line_front(TicketLine* t, char* out) {
    out[0] = 0;
}

static TicketLine line;

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    line_init(&line);
    while (q--) {
        char cmd[8], name[16], out[64];
        long long k;
        scanf("%7s", cmd);
        if (cmd[0] == 'J') {
            scanf("%15s %lld", name, &k);
            printf("%lld\n", line_join(&line, name, k));
        } else if (cmd[0] == 'S') {
            scanf("%lld", &k);
            line_serve(&line, k, out);
            printf("%s\n", out[0] ? out : "NOT ENOUGH");
        } else if (cmd[0] == 'Q') {
            scanf("%lld", &k);
            long long left = line_quit(&line, k);
            if (left < 0) printf("NOT ENOUGH\n");
            else printf("%lld\n", left);
        } else if (cmd[0] == 'T') {
            line_turn(&line, out);
            printf("%s\n", out);
        } else {
            line_front(&line, out);
            printf("%s\n", out);
        }
    }
    return 0;
}
