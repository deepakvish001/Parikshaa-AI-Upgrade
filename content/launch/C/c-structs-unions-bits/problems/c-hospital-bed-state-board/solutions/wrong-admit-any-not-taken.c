#include <stdio.h>

typedef enum { FREE, TAKEN, CLEANING, CLOSED, STATE_COUNT } BedState;

int applyEvent(BedState *bed, char event) {
    switch (event) {
    case 'a':
        if (*bed == TAKEN) return 0;
        *bed = TAKEN;
        return 1;
    case 'd':
        if (*bed != TAKEN) return 0;
        *bed = CLEANING;
        return 1;
    case 'c':
        if (*bed != CLEANING) return 0;
        *bed = FREE;
        return 1;
    case 'r':
        if (*bed != FREE && *bed != CLEANING) return 0;
        *bed = CLOSED;
        return 1;
    case 'o':
        if (*bed != CLOSED) return 0;
        *bed = CLEANING;
        return 1;
    default:
        return 0;
    }
}

const char *stateName(BedState s) {
    static const char *names[] = {"FREE", "TAKEN", "CLEANING", "CLOSED"};
    return names[s];
}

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
