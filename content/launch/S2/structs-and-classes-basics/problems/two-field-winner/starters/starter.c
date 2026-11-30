#include <stdio.h>

struct Runner {
    char name[21];
    int points;
    int time;
};

static struct Runner runners[20000];

/* Return 1 when runner a is strictly better than runner b:
   more points, or equal points and a smaller time. Else return 0. */
int beats(const struct Runner *a, const struct Runner *b) {
    /* TODO: your code here */
    return 0;
}

/* Return the index of the winner. On a full tie, the first runner wins. */
int winner_index(const struct Runner *runners, int n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%20s %d %d", runners[i].name, &runners[i].points, &runners[i].time);
    int w = winner_index(runners, n);
    printf("%s\n", runners[w].name);
    return 0;
}
