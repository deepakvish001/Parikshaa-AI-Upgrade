#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int best_joy(int n, int B, const int* cost, const int* joy) {
    int* best = (int*)malloc((B + 1) * sizeof(int));
    best[0] = 0;
    for (int s = 1; s <= B; s++) best[s] = -1000000000;
    for (int i = 0; i < n; i++) {
        for (int spent = B; spent >= cost[i]; spent--) {
            if (best[spent - cost[i]] + joy[i] > best[spent]) best[spent] = best[spent - cost[i]] + joy[i];
        }
    }
    int answer = best[B] >= 0 ? best[B] : -1;
    free(best);
    return answer;
}

int main(void) {
    int n, B, cost[100], joy[100];
    if (scanf("%d %d", &n, &B) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &cost[i], &joy[i]);
    printf("%d\n", best_joy(n, B, cost, joy));
    return 0;
}
