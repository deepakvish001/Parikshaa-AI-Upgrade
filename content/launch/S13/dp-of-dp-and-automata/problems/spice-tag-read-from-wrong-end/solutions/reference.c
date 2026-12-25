#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

/* m[j][x][y] counts the ways from state x to state y with j different places */
typedef long long Table[4][36][36];

static Table step, row, scratch;

static void times(Table a, Table b, int rows, int size, int t) {
    memset(scratch, 0, sizeof(Table));
    for (int i = 0; i <= t; i++) {
        for (int x = 0; x < rows; x++) {
            for (int z = 0; z < size; z++) {
                long long p = a[i][x][z];
                if (!p) continue;
                for (int j = 0; i + j <= t; j++) {
                    for (int y = 0; y < size; y++) {
                        scratch[i + j][x][y] = (scratch[i + j][x][y] + p * b[j][z][y]) % MOD;
                    }
                }
            }
        }
    }
    memcpy(a, scratch, sizeof(Table));
}

long long risky_tags(int B, long long L, int k, int c, int t) {
    int size = k * k, many = 0;
    int low[180][4];
    for (int carry = 0; carry < k; carry++) {
        for (int a = 0; a < B; a++) {
            low[many][0] = carry;
            low[many][1] = (k * a + carry) / B;
            low[many][2] = a;
            low[many][3] = (k * a + carry) % B;
            many++;
        }
    }

    /* the high end uses the same list: the carry out is needed, the carry in is guessed */
    for (int p = 0; p < many; p++) {
        for (int q = 0; q < many; q++) {
            int miss = (low[p][3] != low[q][2]) + (low[q][3] != low[p][2]);
            if (miss <= t) step[miss][low[p][0] * k + low[q][1]][low[p][1] * k + low[q][0]]++;
        }
    }

    row[0][0][c * k] = 1;
    for (long long pairs = L / 2; pairs > 0; pairs >>= 1) {
        if (pairs & 1) times(row, step, 1, size, t);
        if (pairs > 1) times(step, step, size, size, t);
    }

    long long answer = 0;
    for (int carry = 0; carry < k; carry++) {
        for (int need = 0; need < k; need++) {
            if (L % 2 == 0) {
                if (carry != need) continue;
                for (int j = 0; j <= t; j++) answer += row[j][0][carry * k + need];
                continue;
            }
            for (int a = 0; a < B; a++) {
                int out = (k * a + carry) / B, digit = (k * a + carry) % B;
                if (out != need) continue;
                int miss = digit != a;
                for (int j = 0; j + miss <= t; j++) answer += row[j][0][carry * k + need];
            }
        }
    }
    return answer % MOD;
}

int main(void) {
    int B, k, c, t;
    long long L;
    if (scanf("%d %lld %d %d %d", &B, &L, &k, &c, &t) != 5) return 0;
    printf("%lld\n", risky_tags(B, L, k, c, t));
    return 0;
}
