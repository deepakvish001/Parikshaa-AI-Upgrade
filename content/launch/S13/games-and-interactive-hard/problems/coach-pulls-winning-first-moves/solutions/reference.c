#include <stdio.h>
#include <stdlib.h>
#include <string.h>

enum { START = 213, PERIOD = 36, TABLE = 500 };
int number[TABLE];

void build(void) {
    for (int n = 0; n < TABLE; n++) {
        char reach[256] = {0};
        for (int m = n - 4; m <= n - 3; m++)
            for (int a = 0; 2 * a <= m; a++) reach[number[a] ^ number[m - a]] = 1;
        int value = 0;
        while (reach[value]) value++;
        number[n] = value;
    }
}

int grundy(long long n) {
    return n < TABLE ? number[n] : number[START + (n - START) % PERIOD];
}

/* how many a in 0..m have grundy(a) ^ grundy(m - a) == need */
long long ways(long long m, int need) {
    long long total = 0;
    if (m < 2 * START) {
        for (int a = 0; a <= m; a++) total += (number[a] ^ number[m - a]) == need;
        return total;
    }
    for (int a = 0; a < START; a++) total += (number[a] ^ grundy(m - a)) == need;
    total *= 2;
    long long room = m - 2 * START;
    for (int j = 0; j < PERIOD && j <= room; j++)
        if ((number[START + j] ^ grundy(m - START - j)) == need) total += (room - j) / PERIOD + 1;
    return total;
}

long long winning_pulls(const long long* trains, int k) {
    build();
    int everything = 0;
    for (int i = 0; i < k; i++) everything ^= grundy(trains[i]);
    long long total = 0;
    for (int i = 0; i < k; i++) {
        int need = everything ^ grundy(trains[i]);
        for (int cut = 3; cut <= 4; cut++)
            if (trains[i] >= cut) total += ways(trains[i] - cut, need);
    }
    return total;
}

int main(void) {
    int k;
    if (scanf("%d", &k) != 1) return 0;
    long long* trains = (long long*)malloc(k * sizeof(long long));
    for (int i = 0; i < k; i++) scanf("%lld", &trains[i]);
    printf("%lld\n", winning_pulls(trains, k));
    free(trains);
    return 0;
}
