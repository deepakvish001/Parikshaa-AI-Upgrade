#include <stdio.h>
#include <string.h>

typedef struct {
    char name[16];
    int runs;
    int wickets;
} Player;

static Player players[30000];

int score(const Player *p) { return p->runs + 20 * p->wickets; }

/* One pass, three bests (as indices, -1 = none yet). Strict > keeps the first player on every tie. */
void pick_team(const Player *players, int n, int *bat, int *bowl, int *allr) {
    *bat = *bowl = *allr = -1;
    for (int i = 0; i < n; i++) {
        if (*bat == -1 || players[i].runs > players[*bat].runs) *bat = i;
        if (players[i].wickets > 0 && (*bowl == -1 || players[i].wickets > players[*bowl].wickets)) *bowl = i;
        if (*allr == -1 || score(&players[i]) > score(&players[*allr])) *allr = i;
    }
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%15s %d %d", players[i].name, &players[i].runs, &players[i].wickets);
        int bat, bowl, allr;
        pick_team(players, n, &bat, &bowl, &allr);
        printf("%s %s %s\n", players[bat].name, bowl == -1 ? "NONE" : players[bowl].name, players[allr].name);
    }
    return 0;
}
