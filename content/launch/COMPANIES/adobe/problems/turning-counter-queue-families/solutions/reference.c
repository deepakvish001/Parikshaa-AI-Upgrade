#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char name[200005][11];
    long long count[200005];
    int lo, hi;
    long long people;
    int turned;
} TicketLine;

void line_init(TicketLine* t) {
    t->lo = t->hi = 100002;
    t->people = 0;
    t->turned = 0;
}

long long line_join(TicketLine* t, const char* name, long long k) {
    int back = t->turned ? t->lo : t->hi - 1;
    if (t->lo < t->hi && strcmp(t->name[back], name) == 0) {
        t->count[back] += k;
    } else {
        int at = t->turned ? --t->lo : t->hi++;
        strcpy(t->name[at], name);
        t->count[at] = k;
    }
    t->people += k;
    return t->people;
}

/* Writes the last served family into out; out stays "" if there are fewer than k people. */
void line_serve(TicketLine* t, long long k, char* out) {
    out[0] = 0;
    if (k > t->people) return;
    t->people -= k;
    while (k > 0) {
        int at = t->turned ? t->hi - 1 : t->lo;
        strcpy(out, t->name[at]);
        long long take = k < t->count[at] ? k : t->count[at];
        k -= take;
        t->count[at] -= take;
        if (t->count[at] == 0) {
            if (t->turned) t->hi--;
            else t->lo++;
        }
    }
}

long long line_quit(TicketLine* t, long long k) {
    if (k > t->people) return -1;
    t->people -= k;
    while (k > 0) {
        int at = t->turned ? t->lo : t->hi - 1;
        long long take = k < t->count[at] ? k : t->count[at];
        k -= take;
        t->count[at] -= take;
        if (t->count[at] == 0) {
            if (t->turned) t->lo++;
            else t->hi--;
        }
    }
    return t->people;
}

void line_turn(TicketLine* t, char* out) {
    t->turned = !t->turned;
    if (t->lo == t->hi) strcpy(out, "EMPTY");
    else strcpy(out, t->name[t->turned ? t->hi - 1 : t->lo]);
}

void line_front(TicketLine* t, char* out) {
    if (t->lo == t->hi) {
        strcpy(out, "EMPTY");
        return;
    }
    int at = t->turned ? t->hi - 1 : t->lo;
    sprintf(out, "%s %lld", t->name[at], t->count[at]);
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
