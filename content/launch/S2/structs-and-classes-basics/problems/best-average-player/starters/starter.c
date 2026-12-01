#include <stdio.h>
#include <stdlib.h>

struct Player {
    char name[21];
    int k;
    int *scores;
};

static struct Player players[1000];
static int pool[100000];

/* Return the sum of p->scores[0..k-1]. */
long long total_of(const struct Player *p) {
    /* TODO: your code here */
    return 0;
}

/* Return the index of the player with the best average.
   Two averages that are equal as fractions are a tie: return the first such player. */
int best_player(const struct Player *players, int n) {
    /* TODO: your code here */
    return 0;
}

/* Return the average of the scores times 100, rounded half up to a whole number.
   Example: scores 1 0 0 0 0 0 0 0 have average 0.125, so return 13. */
long long avg_hundredths(const struct Player *p) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n, used = 0;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) {
        scanf("%20s %d", players[i].name, &players[i].k);
        players[i].scores = pool + used;
        for (int j = 0; j < players[i].k; j++) scanf("%d", &players[i].scores[j]);
        used += players[i].k;
    }
    int b = best_player(players, n);
    long long h = avg_hundredths(&players[b]);
    printf("%s %lld.%02lld\n", players[b].name, h / 100, h % 100);
    return 0;
}
