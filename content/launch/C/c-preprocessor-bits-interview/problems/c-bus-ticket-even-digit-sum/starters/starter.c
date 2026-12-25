#include <stdio.h>

// TODO: write ticket_score with recursion
int ticket_score(int ticket) {
    return 0;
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
