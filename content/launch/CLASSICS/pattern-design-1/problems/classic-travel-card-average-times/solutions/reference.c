#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SLOTS (1 << 18)
static char where[1000001][11];
static int since[1000001];
static char keys[SLOTS][24];
static long long sum[SLOTS];
static int rides[SLOTS];

/* The place of the pair "start-end" in the table, making it if it is new. */
static int slot_of(const char* start, const char* end) {
    char key[24];
    snprintf(key, sizeof key, "%s-%s", start, end);
    unsigned h = 2166136261u;
    for (const char* p = key; *p; p++) h = (h ^ (unsigned char)*p) * 16777619u;
    unsigned at = h & (SLOTS - 1);
    while (keys[at][0] && strcmp(keys[at], key) != 0) at = (at + 1) & (SLOTS - 1);
    if (!keys[at][0]) strcpy(keys[at], key);
    return (int)at;
}

/* The card enters this station at time t. */
void check_in(int card, const char* station, int t) {
    strcpy(where[card], station);
    since[card] = t;
}

/* The card leaves at this station at time t. */
void check_out(int card, const char* station, int t) {
    int at = slot_of(where[card], station);
    sum[at] += t - since[card];
    rides[at]++;
}

/* Return the average ride time from start to end. */
double average(const char* start, const char* end) {
    int at = slot_of(start, end);
    return (double)sum[at] / rides[at];
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        char op[4], a[11], b[11];
        int card, t;
        if (scanf("%3s", op) != 1) break;
        if (strcmp(op, "avg") == 0) {
            if (scanf("%10s %10s", a, b) != 2) break;
            printf("%.6f\n", average(a, b));
        } else {
            if (scanf("%d %10s %d", &card, a, &t) != 3) break;
            if (op[0] == 'i') check_in(card, a, t);
            else check_out(card, a, t);
        }
    }
    return 0;
}
