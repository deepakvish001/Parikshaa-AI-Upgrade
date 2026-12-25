#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL

#define NEVER 9
#define LISTS 1500
#define SLOTS 4096

static signed char lists[6][LISTS][64]; /* the lists that can appear before column j */
static int found[6], slot[6][SLOTS];
static int yes_to[6][LISTS], no_to[6][LISTS], grows[6][LISTS], done_moves[6];

/* The number of this list before column j; our own hash table, a new list gets a new number. */
static int number_of(int j, const signed char* cost, int total) {
    unsigned place = 0;
    for (int S = 0; S < total; S++) place = place * 1000003u + (unsigned)cost[S] + 1u;
    place = (place ^ place >> 15) % SLOTS;
    while (slot[j][place] >= 0) {
        if (memcmp(lists[j][slot[j][place]], cost, total) == 0) return slot[j][place];
        place = (place + 1) % SLOTS;
    }
    slot[j][place] = found[j];
    memcpy(lists[j][found[j]], cost, total);
    return found[j]++;
}

/* cost[S] = how many pairs we lose if all border places of the set S must hold a trader who stays free.
   Writes the list after place (row, j); returns how much the best number of pairs grows (0 or 1). */
static int next_list(const signed char* cost, signed char* fresh, int total, int j, int taken) {
    int here = 1 << j, left = here >> 1;
    for (int S = 0; S < total; S++) {
        if (S & here) {
            fresh[S] = taken ? cost[S ^ here] : NEVER;
            continue;
        }
        fresh[S] = cost[S];
        if (taken) {
            int above = cost[S | here], beside = left && !(S & left) ? cost[S | left] : NEVER;
            if (above < NEVER && above - 1 < fresh[S]) fresh[S] = above - 1;
            if (beside < NEVER && beside - 1 < fresh[S]) fresh[S] = beside - 1;
        }
    }
    int grow = -fresh[0];
    for (int S = 0; S < total; S++)
        if (fresh[S] < NEVER) fresh[S] += grow;
    return grow;
}

/* Returns the expected number of pairs modulo 998244353. */
int expected_pairs(int r, int c, int open[][6]) {
    int total = 1 << c, changed = 1;
    signed char fresh[64];
    memset(slot, -1, sizeof(slot));
    memset(fresh, NEVER, sizeof(fresh));
    fresh[0] = 0;
    number_of(0, fresh, total);
    while (changed) {
        changed = 0;
        for (int j = 0; j < c; j++) {
            while (done_moves[j] < found[j]) {
                int s = done_moves[j]++;
                changed = 1;
                grows[j][s] = next_list(lists[j][s], fresh, total, j, 1);
                yes_to[j][s] = number_of((j + 1) % c, fresh, total);
                next_list(lists[j][s], fresh, total, j, 0);
                no_to[j][s] = number_of((j + 1) % c, fresh, total);
            }
        }
    }

    long long inverse = 1, base = 100, answer = 0;
    for (long long e = MOD - 2; e > 0; e /= 2) {
        if (e & 1) inverse = inverse * base % MOD;
        base = base * base % MOD;
    }
    static long long chance[LISTS], following[LISTS];
    chance[0] = 1;
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            long long yes = open[i][j] * inverse % MOD, no = (1 - yes + MOD) % MOD;
            memset(following, 0, sizeof(following));
            for (int s = 0; s < found[j]; s++) {
                if (chance[s] == 0) continue;
                long long x = chance[s] * yes % MOD;
                following[yes_to[j][s]] = (following[yes_to[j][s]] + x) % MOD;
                following[no_to[j][s]] = (following[no_to[j][s]] + chance[s] * no) % MOD;
                if (grows[j][s]) answer = (answer + x) % MOD;
            }
            memcpy(chance, following, sizeof(chance));
        }
    }
    return (int)answer;
}

int main(void) {
    static int open[100][6];
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) scanf("%d", &open[i][j]);
    printf("%d\n", expected_pairs(r, c, open));
    return 0;
}
