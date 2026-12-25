#include <stdio.h>

int ticket_score(int ticket) {
    static int sum = 0;
    sum = 0;
    if (ticket == 0) return 0;
    int digit = ticket % 10;
    if (digit % 2 == 0) sum += digit;
    ticket_score(ticket / 10);
    return sum;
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
