#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007
#define SLOTS 262144

typedef struct {
    char at[42];
    int go[3];
} State;

static State* states;
static int total, room;
static int slot[SLOTS];

/* The number of the state with this table; a new one gets the next number. */
static int number_of(const char* table) {
    unsigned h = 2166136261u;
    for (int i = 0; i < 42; i++) h = (h ^ (unsigned char)table[i]) * 16777619u;
    h ^= h >> 15;
    h %= SLOTS;
    while (slot[h] && memcmp(states[slot[h] - 1].at, table, 42) != 0) h = (h + 1) % SLOTS;
    if (!slot[h]) {
        if (total == room) {
            room = room ? 2 * room : 1024;
            states = (State*)realloc(states, room * sizeof(State));
        }
        memcpy(states[total].at, table, 42);
        slot[h] = ++total;
    }
    return slot[h] - 1;
}

int two_way_rows(int n, int m, char words[][41]) {
    static int kids[42][3];
    static int ends[42], inner[42];
    int nodes = 1;
    for (int i = 0; i < m; i++) {
        int at = 0;
        for (const char* p = words[i]; *p; p++) {
            int c = *p - 'a';
            if (kids[at][c] == 0) kids[at][c] = nodes++;
            inner[at] = 1;
            at = kids[at][c];
        }
        ends[at] = 1;
    }
    char table[42] = {0};
    table[0] = 1;
    number_of(table);
    for (int s = 0; s < total; s++) {
        char state[42];
        memcpy(state, states[s].at, 42);
        for (int c = 0; c < 3; c++) {
            char fresh[42] = {0};
            int alive = 0;
            for (int node = 0; node < nodes; node++) {
                int ways = state[node], to = kids[node][c];
                if (ways == 0 || to == 0) continue;
                if (ends[to]) fresh[0] = fresh[0] + ways > 2 ? 2 : fresh[0] + ways;
                if (inner[to]) fresh[to] = ways;
                alive = alive || fresh[0] || fresh[to];
            }
            int id = alive ? number_of(fresh) : -1;
            states[s].go[c] = id;
        }
    }
    int* rows = (int*)calloc(total, sizeof(int));
    int* after = (int*)calloc(total, sizeof(int));
    rows[0] = 1;
    for (int step = 0; step < n; step++) {
        for (int s = 0; s < total; s++) after[s] = 0;
        for (int s = 0; s < total; s++) {
            if (!rows[s]) continue;
            for (int c = 0; c < 3; c++) {
                int t = states[s].go[c];
                if (t >= 0) after[t] = (after[t] + rows[s]) % MOD;
            }
        }
        int* swap = rows;
        rows = after;
        after = swap;
    }
    int answer = 0;
    for (int s = 0; s < total; s++)
        if (states[s].at[0] == 2) answer = (answer + rows[s]) % MOD;
    free(rows);
    free(after);
    return answer;
}

int main(void) {
    int n, m;
    static char words[40][41];
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%40s", words[i]);
    printf("%d\n", two_way_rows(n, m, words));
    return 0;
}
