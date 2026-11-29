#include <stdio.h>

struct Player {
    char name[21];
    char team;
    int runs;
};

static struct Player players[20000];

/* Return the total runs of all players of team t ('A' or 'B'). */
long long team_total(const struct Player *players, int n, char t) {
    /* TODO: your code here */
    return 0;
}

/* Return "TIE" if the totals are equal. Otherwise return the name of the
   top scorer of the winning team (the first one on a tie). */
const char *winner_line(const struct Player *players, int n, long long total_a, long long total_b) {
    /* TODO: your code here */
    return "TIE";
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%20s %c %d", players[i].name, &players[i].team, &players[i].runs);
    long long sa = team_total(players, n, 'A');
    long long sb = team_total(players, n, 'B');
    printf("%lld %lld\n%s\n", sa, sb, winner_line(players, n, sa, sb));
    return 0;
}
