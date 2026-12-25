#include <stdio.h>

int ticket_score(int ticket) {
    if (ticket < 10) return 0;
    int digit = ticket % 10;
    int share = digit % 2 == 0 ? digit : 0;
    return share + ticket_score(ticket / 10);
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        int t;
        if (scanf("%d", &t) != 1) break;
        printf("%d\n", ticket_score(t));
    }
    return 0;
}
