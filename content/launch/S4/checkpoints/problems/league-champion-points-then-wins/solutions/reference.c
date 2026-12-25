#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the champion's number and writes its points. */
int champion(int n, char** grid, int* best_points) {
    int points_of_best = -1, wins_of_best = -1, team = 0;
    for (int i = 0; i < n; i++) {
        int wins = 0, draws = 0;
        for (int j = 0; j < n; j++) {
            if (grid[i][j] == 'W') wins++;
            if (grid[i][j] == 'D') draws++;
        }
        int points = 3 * wins + draws;
        if (points > points_of_best || (points == points_of_best && wins > wins_of_best)) {
            points_of_best = points;
            wins_of_best = wins;
            team = i + 1;
        }
    }
    *best_points = points_of_best;
    return team;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char** grid = (char**)malloc(n * sizeof(char*));
    for (int i = 0; i < n; i++) {
        grid[i] = (char*)malloc(n + 1);
        scanf("%s", grid[i]);
    }
    int points;
    int team = champion(n, grid, &points);
    printf("%d %d\n", team, points);
    return 0;
}
