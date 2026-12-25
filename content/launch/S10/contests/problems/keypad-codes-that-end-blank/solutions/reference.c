#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

/* n is the upper limit as a string. Returns the count modulo MOD. */
long long blank_codes(const char* n) {
    static char screen[3005];
    static int depth[3005], top[3005];
    static long long first[3005], second[3005];
    int size = strlen(n), length = 0;
    for (int i = 0; i < size; i++) {
        depth[i] = length;
        top[i] = length > 0 ? screen[length - 1] - '0' : -1;
        if (length > 0 && screen[length - 1] == n[i]) length--;
        else screen[length++] = n[i];
    }
    long long total = length == 0 ? 1 : 0;
    long long *row = first, *next = second;
    row[0] = 1;
    for (int r = 0; r < size; r++) {
        int i = size - 1 - r;
        int h = depth[i], low = i == 0 ? 1 : 0, digit = n[i] - '0';
        total = (total + (digit - low) * row[h + 1]) % MOD;
        if (h > 0 && low <= top[i] && top[i] < digit) total = (total + row[h - 1] - row[h + 1] + MOD) % MOD;
        if (r % 2 == 1 && r + 1 < size) total = (total + 9 * row[1]) % MOD;
        next[0] = 10 * row[1] % MOD;
        for (int d = 1; d <= size; d++) next[d] = (row[d - 1] + 9 * row[d + 1]) % MOD;
        long long* swap = row;
        row = next;
        next = swap;
    }
    return total;
}

int main(void) {
    static char n[3005];
    if (scanf("%3004s", n) != 1) return 0;
    printf("%lld\n", blank_codes(n));
    return 0;
}
