#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL

typedef struct {
    int after;   /* the new border, 3 bits a tree */
    int to[8];   /* the new number of every old group, -1 if it left the border */
    int groups;  /* how many old groups, with group 0 */
    int fresh;   /* the group of the new tree */
} Move;

typedef struct {
    int border;
    long long table[6][6]; /* expected product of the crates of two groups; group 0 is the number 1 */
} State;

static Move make_move(int border, int c, int j, int alive) {
    int raw[8], same[8], name[8], top = 0, used = 1;
    for (int t = 0; t < c; t++) {
        raw[t] = border >> (3 * t) & 7;
        if (raw[t] > top) top = raw[t];
    }
    top++;
    int up = raw[j], left = j > 0 ? raw[j - 1] : 0;
    raw[j] = 0;
    for (int g = 0; g < 8; g++) {
        same[g] = g;
        name[g] = -1;
    }
    name[0] = 0;
    if (alive) {
        if (up) same[up] = top;
        if (left) same[left] = top;
        raw[j] = top;
    }
    Move m;
    m.after = 0;
    for (int t = 0; t < c; t++) {
        int g = same[raw[t]];
        if (name[g] < 0) name[g] = used++;
        m.after |= name[g] << (3 * t);
    }
    m.groups = top;
    for (int g = 0; g < top; g++) m.to[g] = name[same[g]];
    m.fresh = alive ? name[top] : 0;
    return m;
}

/* Returns the expected money modulo 998244353. */
int expected_income(int r, int c, int crates[][8], int survive[][8]) {
    long long inverse = 1, base = 100;
    for (long long e = MOD - 2; e > 0; e /= 2) {
        if (e & 1) inverse = inverse * base % MOD;
        base = base * base % MOD;
    }
    int limit = 1 << (3 * c);
    int* where = (int*)malloc(limit * sizeof(int));
    for (int k = 0; k < limit; k++) where[k] = -1;
    State* now = (State*)calloc(400, sizeof(State));
    State* next_layer = (State*)calloc(400, sizeof(State));
    int states = 1;
    now[0].table[0][0] = 1;
    long long answer = 0, scale = 1;
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            long long w = crates[i][j], gone = 0;
            int made = 0;
            for (int s = 0; s < states; s++) {
                for (int alive = 0; alive < 2; alive++) {
                    long long chance = alive ? survive[i][j] : 100 - survive[i][j];
                    if (chance == 0) continue;
                    Move m = make_move(now[s].border, c, j, alive);
                    if (where[m.after] < 0) {
                        where[m.after] = made;
                        memset(&next_layer[made], 0, sizeof(State));
                        next_layer[made++].border = m.after;
                    }
                    State* old = &now[s];
                    State* new_state = &next_layer[where[m.after]];
                    for (int a = 0; a < m.groups; a++) {
                        int x = m.to[a];
                        if (x < 0) {
                            gone = (gone + chance * old->table[a][a]) % MOD;
                            continue;
                        }
                        for (int b = 0; b < m.groups; b++) {
                            int y = m.to[b];
                            if (y >= 0) new_state->table[x][y] = (new_state->table[x][y] + chance * old->table[a][b]) % MOD;
                        }
                    }
                    if (alive) {
                        int f = m.fresh;
                        for (int b = 0; b < m.groups; b++) {
                            int y = m.to[b];
                            long long extra = chance * w * old->table[0][b] % MOD;
                            new_state->table[f][y] = (new_state->table[f][y] + extra) % MOD;
                            new_state->table[y][f] = (new_state->table[y][f] + extra) % MOD;
                        }
                        new_state->table[f][f] = (new_state->table[f][f] + chance * w * w % MOD * old->table[0][0]) % MOD;
                    }
                }
            }
            scale = scale * inverse % MOD;
            answer = (answer + gone * scale) % MOD;
            for (int s = 0; s < made; s++) where[next_layer[s].border] = -1;
            State* swap = now;
            now = next_layer;
            next_layer = swap;
            states = made;
        }
    }
    for (int s = 0; s < states; s++)
        for (int a = 1; a < 6; a++) answer = (answer + now[s].table[a][a] * scale) % MOD;
    free(where);
    free(now);
    free(next_layer);
    return (int)answer;
}

int main(void) {
    static int crates[40][8], survive[40][8];
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) scanf("%d", &crates[i][j]);
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) scanf("%d", &survive[i][j]);
    printf("%d\n", expected_income(r, c, crates, survive));
    return 0;
}
