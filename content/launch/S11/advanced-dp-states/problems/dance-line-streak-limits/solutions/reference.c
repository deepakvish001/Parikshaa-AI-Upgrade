#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_lines(int n, int a, int b) {
    const int MOD = 1000000007;
    static int store[4][5][1500];
    int (*up)[1500] = store[0], (*down)[1500] = store[1], (*nu)[1500] = store[2], (*nd)[1500] = store[3];
    if (n == 1) return 1;
    up[0][1] = 1;
    down[0][0] = 1;
    for (int size = 3; size <= n; size++) {
        int old = size - 1;
        for (int k = 0; k < a; k++) {
            int run = 0;
            for (int s = 0; s < size; s++) {
                nu[k][s] = run;
                if (s == old) break;
                if (k) run = (run + up[k - 1][s]) % MOD;
                else for (int j = 0; j < b; j++) run = (run + down[j][s]) % MOD;
            }
        }
        for (int k = 0; k < b; k++) {
            int run = 0;
            for (int s = old; s >= 0; s--) {
                if (s < old) {
                    if (k) run = (run + down[k - 1][s]) % MOD;
                    else for (int j = 0; j < a; j++) run = (run + up[j][s]) % MOD;
                }
                nd[k][s] = run;
            }
        }
        int (*t)[1500] = up; up = nu; nu = t;
        t = down; down = nd; nd = t;
    }
    int total = 0;
    for (int k = 0; k < a; k++) for (int s = 0; s < n; s++) total = (total + up[k][s]) % MOD;
    for (int k = 0; k < b; k++) for (int s = 0; s < n; s++) total = (total + down[k][s]) % MOD;
    return total;
}

int main(void) {
    int n, a, b;
    if (scanf("%d %d %d", &n, &a, &b) != 3) return 0;
    printf("%d\n", count_lines(n, a, b));
    return 0;
}
