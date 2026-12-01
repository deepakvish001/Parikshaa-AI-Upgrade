#include <stdio.h>

struct Student {
    char name[11];
    int house;
    int points;
};

static struct Student cls[200000];
static int best[1001];

/* best[k] = index of the top student of house k so far, or -1 while house k has nobody.
   Strict > keeps the first student on a tie. */
void top_per_house(const struct Student *cls, int n, int h, int *best) {
    for (int k = 0; k <= h; k++) best[k] = -1;
    for (int i = 0; i < n; i++) {
        int house = cls[i].house;
        if (best[house] == -1 || cls[i].points > cls[best[house]].points) best[house] = i;
    }
}

int main(void) {
    int n, h;
    if (scanf("%d %d", &n, &h) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%10s %d %d", cls[i].name, &cls[i].house, &cls[i].points);
    top_per_house(cls, n, h, best);
    for (int k = 1; k <= h; k++) {
        int b = best[k];
        if (b == -1) printf("NONE\n");
        else printf("%s %d\n", cls[b].name, cls[b].points);
    }
    return 0;
}
