#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_cut(const void* x, const void* y) {
    const int* a = x;
    const int* b = y;
    return (a[0] > b[0]) - (a[0] < b[0]);
}

/* d[i], c[i]: minutes and cut-off of lot i+1. Returns the earliest finish of all lots, or -1. */
int finish_both(int n, const int* d, const int* c) {
    int lots[500][2];
    int sum = 0;
    for (int i = 0; i < n; i++) {
        lots[i][0] = c[i];
        lots[i][1] = d[i];
        sum += d[i];
    }
    qsort(lots, n, sizeof(lots[0]), by_cut);
    char* can = calloc(sum + 1, 1);
    can[0] = 1;
    int total = 0;
    for (int i = 0; i < n; i++) {
        int cut = lots[i][0], need = lots[i][1];
        total += need;
        for (int x = total; x >= 0; x--) {
            int first = x >= need && x <= cut && can[x - need];
            int second = total - x <= cut && can[x];
            can[x] = first || second;
        }
    }
    int answer = -1;
    for (int big = (total + 1) / 2; big <= total && answer < 0; big++)
        if (can[big] || can[total - big]) answer = big;
    free(can);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int d[500], c[500];
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    printf("%d\n", finish_both(n, d, c));
    return 0;
}
