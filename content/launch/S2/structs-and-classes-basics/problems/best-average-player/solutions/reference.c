#include <stdio.h>
#include <stdlib.h>

struct Player {
    char name[21];
    int k;
    int *scores;
};

static struct Player players[1000];
static int pool[100000];

/* The sum of one player's scores. It can reach 10^11, so it is long long. */
long long total_of(const struct Player *p) {
    long long total = 0;
    for (int j = 0; j < p->k; j++) total += p->scores[j];
    return total;
}

/* Compare averages exactly with cur * bk > best_total * k. Strict > keeps the first on a tie. */
int best_player(const struct Player *players, int n) {
    int best = 0;
    long long best_total = total_of(&players[0]);
    for (int i = 1; i < n; i++) {
        long long cur = total_of(&players[i]);
        if (cur * players[best].k > best_total * players[i].k) {
            best = i;
            best_total = cur;
        }
    }
    return best;
}

/* The average times 100, rounded half up: (200 * total + k) / (2 * k). */
long long avg_hundredths(const struct Player *p) {
    long long k = p->k;
    return (200 * total_of(p) + k) / (2 * k);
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
