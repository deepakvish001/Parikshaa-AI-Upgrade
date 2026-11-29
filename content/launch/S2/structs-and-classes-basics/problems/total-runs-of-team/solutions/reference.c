#include <stdio.h>

struct Player {
    char name[21];
    char team;
    int runs;
};

static struct Player players[20000];

/* Add the runs of every player of team t. The total can pass 2^31 - 1, so it is long long. */
long long team_total(const struct Player *players, int n, char t) {
    long long total = 0;
    for (int i = 0; i < n; i++) {
        if (players[i].team == t) total += players[i].runs;
    }
    return total;
}

/* Equal totals: no winner. Else the top scorer of the winning team, first one on a tie. */
const char *winner_line(const struct Player *players, int n, long long total_a, long long total_b) {
    if (total_a == total_b) return "TIE";
    char win = total_a > total_b ? 'A' : 'B';
    int best = -1;
    for (int i = 0; i < n; i++) {
        if (players[i].team == win && (best == -1 || players[i].runs > players[best].runs)) best = i;
    }
    return players[best].name;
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
