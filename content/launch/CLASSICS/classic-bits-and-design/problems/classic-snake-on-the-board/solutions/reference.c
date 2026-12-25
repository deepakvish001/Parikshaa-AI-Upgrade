#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* food_r, food_c hold f sweets. Print one number for each move. */
void play_snake(int R, int C, int f, const int* food_r, const int* food_c, const char* moves) {
    int m = (int)strlen(moves);
    int* body = (int*)malloc((m + 2) * sizeof(int));
    char* taken = (char*)calloc((size_t)R * C, 1);
    int head = 0, tail = 0, r = 0, c = 0, score = 0;
    body[0] = 0;
    taken[0] = 1;
    for (int i = 0; i < m; i++) {
        char d = moves[i];
        r += (d == 'D') - (d == 'U');
        c += (d == 'R') - (d == 'L');
        int eats = score < f && food_r[score] == r && food_c[score] == c;
        if (!eats) taken[body[tail++]] = 0;
        if (r < 0 || r >= R || c < 0 || c >= C || taken[r * C + c]) {
            printf("-1\n");
            break;
        }
        body[++head] = r * C + c;
        taken[r * C + c] = 1;
        if (eats) score++;
        printf("%d\n", score);
    }
    free(body);
    free(taken);
}

static char moves[100005];

int main(void) {
    int R, C, f, m;
    if (scanf("%d %d %d %d", &R, &C, &f, &m) != 4) return 0;
    int* food_r = (int*)malloc((f + 1) * sizeof(int));
    int* food_c = (int*)malloc((f + 1) * sizeof(int));
    for (int i = 0; i < f; i++) scanf("%d %d", &food_r[i], &food_c[i]);
    scanf("%100000s", moves);
    play_snake(R, C, f, food_r, food_c, moves);
    return 0;
}
