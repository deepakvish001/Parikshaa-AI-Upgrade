#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int price;
    int stars;
} Game;

int best_game(int n, int budget, const Game* games) {
    int best = -1;
    for (int i = 0; i < n; i++) {
        Game g = games[i];
        if (g.price > budget) continue;
        if (best == -1 || g.stars > games[best - 1].stars ||
            (g.stars == games[best - 1].stars && g.price < games[best - 1].price)) {
            best = i + 1;
        }
    }
    return best;
}

int main(void) {
    int n, budget;
    if (scanf("%d %d", &n, &budget) != 2) return 0;
    Game* games = (Game*)malloc(n * sizeof(Game));
    for (int i = 0; i < n; i++) scanf("%d %d", &games[i].price, &games[i].stars);
    printf("%d\n", best_game(n, budget, games));
    free(games);
    return 0;
}
