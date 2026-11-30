#include <stdio.h>

static char enter[50000][6], leave[50000][6];
static int fees[50000];

/* "HH:MM" -> minutes after midnight: 09:50 is 9 * 60 + 50 = 590. */
int minutes_of(const char *t) {
    int h = (t[0] - '0') * 10 + (t[1] - '0');
    int m = (t[3] - '0') * 10 + (t[4] - '0');
    return h * 60 + m;
}

/* 20 covers the first hour, even a stay of 0 minutes. */
int fee_for(int stay) {
    if (stay <= 60) return 20;
    int extra = stay - 60;
    int halves = (extra + 29) / 30; /* every started half hour counts */
    return 20 + 10 * halves;
}

void parking_fees(char enter[][6], char leave[][6], int n, int *fees) {
    for (int i = 0; i < n; i++) {
        int stay = minutes_of(leave[i]) - minutes_of(enter[i]);
        fees[i] = fee_for(stay);
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%5s", enter[i]);
    for (int i = 0; i < n; i++) scanf("%5s", leave[i]);
    parking_fees(enter, leave, n, fees);
    for (int i = 0; i < n; i++) {
        if (i > 0) putchar(' ');
        printf("%d", fees[i]);
    }
    putchar('\n');
    return 0;
}
