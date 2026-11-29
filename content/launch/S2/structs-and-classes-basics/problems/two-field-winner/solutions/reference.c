#include <stdio.h>

struct Runner {
    char name[21];
    int points;
    int time;
};

static struct Runner runners[20000];

/* 1 when runner a is strictly better than runner b, else 0. */
int beats(const struct Runner *a, const struct Runner *b) {
    if (a->points != b->points) return a->points > b->points;
    return a->time < b->time;
}

/* Keep the index of the best runner. A full tie never moves best, so the first one stays. */
int winner_index(const struct Runner *runners, int n) {
    int best = 0;
    for (int i = 1; i < n; i++) {
        if (beats(&runners[i], &runners[best])) best = i;
    }
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%20s %d %d", runners[i].name, &runners[i].points, &runners[i].time);
    int w = winner_index(runners, n);
    printf("%s\n", runners[w].name);
    return 0;
}
