#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int least_minutes(int n, int a, int b, int c) {
    int* cost = (int*)calloc(n + 1, sizeof(int));
    for (int x = 2; x <= n; x++) {
        int best = cost[x - 1] + a;
        if (x % 2 == 0 && cost[x / 2] + b < best) best = cost[x / 2] + b;
        if (x % 3 == 0 && cost[x / 3] + c < best) best = cost[x / 3] + c;
        cost[x] = best;
    }
    int answer = cost[n];
    free(cost);
    return answer;
}

int main(void) {
    int n, a, b, c;
    if (scanf("%d %d %d %d", &n, &a, &b, &c) != 4) return 0;
    printf("%d\n", least_minutes(n, a, b, c));
    return 0;
}
