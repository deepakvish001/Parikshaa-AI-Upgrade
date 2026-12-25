#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char name[11];
    int gold, silver, bronze;
} House;

int better(House a, House b) {
    if (a.gold != b.gold) return a.gold > b.gold;
    if (a.silver != b.silver) return a.silver > b.silver;
    return a.bronze > b.bronze;
}

/* Returns the index of the winning house. */
int winning_house(const House* houses, int n) {
    int best = 0;
    for (int i = 1; i < n; i++) {
        if (better(houses[i], houses[best])) best = i;
    }
    return best;
}

int main(void) {
    int n;
    static House houses[1005];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%10s %d %d %d", houses[i].name, &houses[i].gold, &houses[i].silver, &houses[i].bronze);
    printf("%s\n", houses[winning_house(houses, n)].name);
    return 0;
}
