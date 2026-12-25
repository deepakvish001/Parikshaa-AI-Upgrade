#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* places of game t in round r; place n - 1 is the middle */
void game_at(int n, int r, int t, int* white, int* black) {
    int x = t == 0 ? n - 1 : (r + t) % (n - 1);
    int y = t == 0 ? r : (r - t + n - 1) % (n - 1);
    int keep = t == 0 ? r % 2 == 0 : t % 2 == 1;
    *white = keep ? x : y;
    *black = keep ? y : x;
}

/* first and each round hold n numbers: white, black, white, black, ...
   Write the n - 1 rounds one after another into plan. */
void plan_camp(int n, const int* first, int* plan) {
    int* child = (int*)calloc(n, sizeof(int));
    int w, b;
    for (int t = 0; t < n / 2; t++) {
        game_at(n, 0, t, &w, &b);
        child[w] = first[2 * t];
        child[b] = first[2 * t + 1];
    }
    for (int r = 0; r < n - 1; r++) {
        for (int t = 0; t < n / 2; t++) {
            game_at(n, r, t, &w, &b);
            plan[r * n + 2 * t] = child[w];
            plan[r * n + 2 * t + 1] = child[b];
        }
    }
    free(child);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* first = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &first[i]);
    int* plan = (int*)calloc((size_t)n * (n - 1), sizeof(int));
    plan_camp(n, first, plan);
    printf("%d\n", n - 2);
    for (int i = 0; i < n * (n - 1); i++) printf("%d%c", plan[i], i % n == n - 1 ? '\n' : ' ');
    free(first);
    free(plan);
    return 0;
}
