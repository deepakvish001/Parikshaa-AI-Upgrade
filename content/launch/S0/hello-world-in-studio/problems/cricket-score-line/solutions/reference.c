#include <stdio.h>

int main(void) {
    char team[16];
    int runs, wickets;
    if (scanf("%15s %d %d", team, &runs, &wickets) != 3) return 0;
    printf("%s %d/%d\n", team, runs, wickets);
    return 0;
}
