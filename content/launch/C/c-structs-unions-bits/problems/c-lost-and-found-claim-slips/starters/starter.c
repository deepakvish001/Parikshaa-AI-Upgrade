#include <stdio.h>

// TODO: a tag and a union, then the five functions
typedef struct { int kind; } Claim;
Claim makeTicket(long long x) { Claim c = {0}; return c; }
Claim makeToken(int x) { Claim c = {0}; return c; }
Claim makeBerth(char coach, int seat) { Claim c = {0}; return c; }
void printClaim(const Claim *p) {}
int sameClaim(const Claim *a, const Claim *b) { return 0; }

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
