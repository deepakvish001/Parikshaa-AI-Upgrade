#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_timetables(int n) {
    const long long MOD = 1000000007;
    long long soft[3] = {1, 0, 0}, hard[3] = {0, 0, 0};
    for (int day = 0; day < n; day++) {
        long long newSoft[3], newHard[3];
        for (int k = 0; k < 3; k++) {
            newSoft[k] = 2 * (soft[k] + hard[k]) % MOD;
            newHard[k] = soft[(k + 2) % 3];
        }
        for (int k = 0; k < 3; k++) {
            soft[k] = newSoft[k];
            hard[k] = newHard[k];
        }
    }
    return (int)((soft[0] + hard[0]) % MOD);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    printf("%d\n", count_timetables(n));
    return 0;
}
