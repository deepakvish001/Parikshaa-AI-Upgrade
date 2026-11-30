#include <stdio.h>
#include <string.h>

/* Keep the best (name, score) seen so far. strcmp gives dictionary order. */
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char best[9], name[9];
    int best_score, score;
    if (scanf("%8s %d", best, &best_score) != 2) return 0;
    for (int i = 1; i < n; i++) {
        if (scanf("%8s %d", name, &score) != 2) return 0;
        if (score > best_score || (score == best_score && strcmp(name, best) < 0)) {
            strcpy(best, name);
            best_score = score;
        }
    }
    printf("%s %d\n", best, best_score);
    return 0;
}
