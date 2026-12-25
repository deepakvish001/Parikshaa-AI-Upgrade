#include <stdio.h>

typedef enum { TICKET, TOKEN, BERTH } ClaimKind;

typedef struct {
    ClaimKind kind;
    union {
        long long ticket;
        int token;
        struct {
            char coach;
            int seat;
        } berth;
    } as;
} Claim;

Claim makeTicket(long long x) {
    Claim c;
    c.kind = TICKET;
    c.as.ticket = x;
    return c;
}

Claim makeToken(int x) {
    Claim c;
    c.kind = TOKEN;
    c.as.token = x;
    return c;
}

Claim makeBerth(char coach, int seat) {
    Claim c;
    c.kind = BERTH;
    c.as.berth.coach = coach;
    c.as.berth.seat = seat;
    return c;
}

void printClaim(const Claim *p) {
    if (p->kind == TICKET) printf("ticket %lld", p->as.ticket);
    else if (p->kind == TOKEN) printf("token %d", p->as.token);
    else printf("berth %c-%d", p->as.berth.coach, p->as.berth.seat);
}

int sameClaim(const Claim *a, const Claim *b) {
    long long x = a->kind == TICKET ? a->as.ticket : a->kind == TOKEN ? a->as.token : a->as.berth.seat;
    long long y = b->kind == TICKET ? b->as.ticket : b->kind == TOKEN ? b->as.token : b->as.berth.seat;
    return x == y;
}

static Claim slips[2000];

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int i = 0; i < q; i++) {
        char type;
        if (scanf(" %c", &type) != 1) return 0;
        if (type == 'B') {
            char coach;
            int seat;
            if (scanf(" %c %d", &coach, &seat) != 2) return 0;
            slips[i] = makeBerth(coach, seat);
        } else {
            long long x;
            if (scanf("%lld", &x) != 1) return 0;
            slips[i] = type == 'P' ? makeTicket(x) : makeToken((int)x);
        }
        int earlier = 0;
        for (int j = 0; j < i; j++) earlier += sameClaim(&slips[j], &slips[i]);
        printClaim(&slips[i]);
        printf(" %d\n", earlier);
    }
    return 0;
}
