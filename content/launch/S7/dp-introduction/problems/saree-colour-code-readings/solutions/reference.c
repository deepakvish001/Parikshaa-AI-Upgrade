#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_readings(const char* slip, int lo, int hi) {
    int n = strlen(slip);
    long long* ways = (long long*)calloc(n + 1, sizeof(long long));
    ways[0] = 1;
    for (int i = 1; i <= n; i++) {
        long long total = 0;
        int value = 0, place = 1;
        for (int size = 1; size <= 3 && size <= i; size++) {
            value += (slip[i - size] - '0') * place;
            place *= 10;
            if (slip[i - size] != '0' && value >= lo && value <= hi) total += ways[i - size];
        }
        ways[i] = total % 1000000007;
    }
    int answer = (int)ways[n];
    free(ways);
    return answer;
}

int main(void) {
    static char slip[100005];
    int lo, hi;
    if (scanf("%d %d %100000s", &lo, &hi, slip) != 3) return 0;
    printf("%d\n", count_readings(slip, lo, hi));
    return 0;
}
