#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long number[676], memo[676];
static int times_of[676][676];
static int is_formula[676], done[676];

static int spot(const char* name) {
    return (atoi(name + 1) - 1) * 26 + name[0] - 'A';
}

static long long value(int i) {
    if (!is_formula[i]) return number[i];
    if (!done[i]) {
        long long total = 0;
        for (int j = 0; j < 676; j++) {
            if (times_of[i][j]) total += times_of[i][j] * value(j);
        }
        memo[i] = total;
        done[i] = 1;
    }
    return memo[i];
}

void set_value(const char* cell, long long v) {
    int i = spot(cell);
    number[i] = v;
    is_formula[i] = 0;
}

void set_sum(const char* cell, int k, char refs[][16]) {
    int i = spot(cell);
    memset(times_of[i], 0, sizeof times_of[i]);
    for (int t = 0; t < k; t++) {
        const char* colon = strchr(refs[t], ':');
        int first = spot(refs[t]);
        int last = colon ? spot(colon + 1) : first;
        for (int row = first / 26; row <= last / 26; row++)
            for (int col = first % 26; col <= last % 26; col++) times_of[i][row * 26 + col]++;
    }
    is_formula[i] = 1;
}

long long get(const char* cell) {
    memset(done, 0, sizeof done);
    return value(spot(cell));
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        char command[8], cell[16];
        if (scanf("%7s %15s", command, cell) != 2) return 0;
        if (command[1] == 'e' && command[0] == 's') {
            long long v;
            if (scanf("%lld", &v) != 1) return 0;
            set_value(cell, v);
        } else if (command[0] == 's') {
            int k;
            char refs[5][16];
            if (scanf("%d", &k) != 1) return 0;
            for (int t = 0; t < k; t++) {
                if (scanf("%15s", refs[t]) != 1) return 0;
            }
            set_sum(cell, k, refs);
        } else {
            printf("%lld\n", get(cell));
        }
    }
    return 0;
}
