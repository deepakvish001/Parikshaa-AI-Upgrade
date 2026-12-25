#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long fair_routes(int r, int c, int k, const int* fish) {
    const long long mod = 1000000007;
    static long long row[100][50];
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            long long cur[50] = {0};
            int add = fish[i * c + j] % k;
            if (i == 0 && j == 0) cur[add] = 1;
            else {
                for (int m = 0; m < k; m++) {
                    long long v = i > 0 ? row[j][m] : 0;
                    if (j > 0) v += row[j - 1][m];
                    cur[(m + add) % k] = v % mod;
                }
            }
            for (int m = 0; m < k; m++) row[j][m] = cur[m];
        }
    }
    return row[c - 1][0];
}

int main(void) {
    int r, c, k;
    static int fish[10000];
    if (scanf("%d %d %d", &r, &c, &k) != 3) return 0;
    for (int i = 0; i < r * c; i++) scanf("%d", &fish[i]);
    printf("%lld\n", fair_routes(r, c, k, fish));
    return 0;
}
