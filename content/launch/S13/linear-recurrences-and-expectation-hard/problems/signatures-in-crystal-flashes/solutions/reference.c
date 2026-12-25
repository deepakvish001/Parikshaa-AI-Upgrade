#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL
static long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

static long long bets[8][8]; /* bets[j][i]: ends of word i that are starts of word j */

/* the expected time until the first word of the group is seen */
static long long first_time(const int* group, int n) {
    long long rows[8][9];
    for (int a = 0; a < n; a++) {
        for (int b = 0; b < n; b++) rows[a][b] = bets[group[a]][group[b]];
        rows[a][n] = 1;
    }
    for (int col = 0; col < n; col++) {
        int at = col;
        while (rows[at][col] == 0) at++;
        for (int b = 0; b <= n; b++) {
            long long t = rows[col][b];
            rows[col][b] = rows[at][b];
            rows[at][b] = t;
        }
        long long inv = power(rows[col][col], MOD - 2);
        for (int b = 0; b <= n; b++) rows[col][b] = rows[col][b] * inv % MOD;
        for (int i = 0; i < n; i++) {
            long long f = rows[i][col];
            if (i == col || f == 0) continue;
            for (int b = col; b <= n; b++) rows[i][b] = (rows[i][b] + (MOD - f) * rows[col][b]) % MOD;
        }
    }
    long long sum = 0;
    for (int i = 0; i < n; i++) sum += rows[i][n];
    return power(sum % MOD, MOD - 2);
}

long long expected_flashes(int c, int k, int r, char** words) {
    int inside[8] = {0}; /* the words inside word i */
    int length[8], longest = 0;
    for (int i = 0; i < k; i++) {
        length[i] = strlen(words[i]);
        if (length[i] > longest) longest = length[i];
    }
    long long* weight = (long long*)malloc((longest + 1) * sizeof(long long));
    int* back = (int*)malloc((longest + 1) * sizeof(int));
    weight[0] = 1;
    for (int i = 1; i <= longest; i++) weight[i] = weight[i - 1] * c % MOD;
    for (int j = 0; j < k; j++) {
        const char* w = words[j];
        int size = length[j], at = 0;
        back[0] = 0;
        for (int i = 1; i < size; i++) {
            while (at && w[at] != w[i]) at = back[at - 1];
            if (w[at] == w[i]) at++;
            back[i] = at;
        }
        for (int i = 0; i < k; i++) {
            at = 0;
            for (int p = 0; p < length[i]; p++) {
                char ch = words[i][p];
                if (at == size) at = back[at - 1];
                while (at && w[at] != ch) at = back[at - 1];
                if (w[at] == ch) at++;
                if (at == size && i != j) inside[i] |= 1 << j;
            }
            long long total = 0;
            for (; at; at = back[at - 1]) total += weight[at];
            bets[j][i] = total % MOD;
        }
    }
    free(weight);
    free(back);
    long long choose[10][10] = {{0}};
    for (int a = 0; a <= k; a++) {
        choose[a][0] = 1;
        for (int b = 1; b <= a; b++) choose[a][b] = choose[a - 1][b - 1] + choose[a - 1][b];
    }
    long long answer = 0;
    int late = k - r + 1; /* the r-th smallest time is the late-th largest */
    for (int mask = 1; mask < 1 << k; mask++) {
        int size = 0, n = 0, group[8];
        for (int i = 0; i < k; i++) {
            if (!(mask >> i & 1)) continue;
            size++;
            if (!(inside[i] & mask)) group[n++] = i;
        }
        if (size < late) continue;
        long long part = choose[size - 1][late - 1] * first_time(group, n) % MOD;
        answer = (answer + ((size - late) % 2 ? MOD - part : part)) % MOD;
    }
    return answer;
}

int main(void) {
    int c, k, r;
    char* words[8];
    static char line[100005];
    if (scanf("%d %d %d", &c, &k, &r) != 3) return 0;
    for (int i = 0; i < k; i++) {
        scanf("%100004s", line);
        words[i] = (char*)malloc(strlen(line) + 1);
        strcpy(words[i], line);
    }
    printf("%lld\n", expected_flashes(c, k, r, words));
    for (int i = 0; i < k; i++) free(words[i]);
    return 0;
}
