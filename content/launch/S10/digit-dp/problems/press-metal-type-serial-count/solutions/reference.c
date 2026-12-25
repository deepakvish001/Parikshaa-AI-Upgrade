#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
static long long choose[45][45];

static void ways(int places, const int* left, long long* f) {
    for (int i = 0; i <= places; i++) f[i] = i == 0;
    for (int d = 0; d < 10; d++) {
        for (int have = places; have > 0; have--) {
            long long total = f[have];
            int top = left[d] < have ? left[d] : have;
            for (int j = 1; j <= top; j++) total = (total + f[have - j] * choose[have][j]) % MOD;
            f[have] = total;
        }
    }
}

/* n is N as a string, stock has 10 values. Returns the count modulo 1000000007. */
long long count_settable(const char* n, const int* stock) {
    int length = strlen(n);
    for (int i = 0; i <= length; i++) {
        choose[i][0] = 1;
        for (int j = 1; j <= i; j++) choose[i][j] = (choose[i - 1][j - 1] + choose[i - 1][j]) % MOD;
    }
    int left[10];
    for (int d = 0; d < 10; d++) left[d] = stock[d];
    long long answer = 0, f[45];
    for (int first = 1; first <= 9; first++) {
        if (left[first] == 0) continue;
        left[first]--;
        ways(length - 1, left, f);
        for (int m = 0; m < length - 1; m++) answer = (answer + f[m]) % MOD;
        left[first]++;
    }
    int alive = 1;
    for (int i = 0; i < length; i++) {
        int here = n[i] - '0';
        for (int d = i == 0 ? 1 : 0; d < here; d++) {
            if (left[d] > 0) {
                left[d]--;
                ways(length - 1 - i, left, f);
                answer += f[length - 1 - i];
                left[d]++;
            }
        }
        answer %= MOD;
        if (left[here] == 0) {
            alive = 0;
            break;
        }
        left[here]--;
    }
    if (alive) answer++;
    return answer % MOD;
}

int main(void) {
    char n[48];
    int stock[10];
    if (scanf("%45s", n) != 1) return 0;
    for (int d = 0; d < 10; d++) scanf("%d", &stock[d]);
    printf("%lld\n", count_settable(n, stock));
    return 0;
}
