#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int best_joy(int n, int b, int v, const int* cost, const int* joy) {
    static int plain[5005], used[5005];
    for (int i = 0; i < n; i++) {
        int c = cost[i], j = joy[i];
        for (int money = b; money >= 0; money--) {
            int top = used[money];
            if (c <= v && plain[money] + j > top) top = plain[money] + j;
            if (c <= money) {
                if (used[money - c] + j > top) top = used[money - c] + j;
                if (plain[money - c] + j > plain[money]) plain[money] = plain[money - c] + j;
            }
            used[money] = top;
        }
    }
    return plain[b] > used[b] ? plain[b] : used[b];
}

int main(void) {
    int n, b, v;
    static int cost[205], joy[205];
    if (scanf("%d %d %d", &n, &b, &v) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &cost[i], &joy[i]);
    printf("%d\n", best_joy(n, b, v, cost, joy));
    return 0;
}
