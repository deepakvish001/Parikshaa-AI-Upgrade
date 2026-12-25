#include <stdio.h>

// TODO: put the names in the right order
typedef enum { CLOSED, CLEANING, TAKEN, FREE, STATE_COUNT } BedState;
int applyEvent(BedState *bed, char event) { return 0; }
const char *stateName(BedState s) { return "?"; }

int main(void) {
    int n, q;
    BedState beds[101];
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 1; i <= n; i++) beds[i] = FREE;
    while (q--) {
        char event;
        int b;
        if (scanf(" %c %d", &event, &b) != 2) return 0;
        int ok = applyEvent(&beds[b], event);
        printf("%s%s\n", stateName(beds[b]), ok ? "" : " refused");
    }
    for (int s = 0; s < STATE_COUNT; s++) {
        int count = 0;
        for (int i = 1; i <= n; i++)
            if (beds[i] == (BedState)s) count++;
        printf("%s %d\n", stateName((BedState)s), count);
    }
    return 0;
}
