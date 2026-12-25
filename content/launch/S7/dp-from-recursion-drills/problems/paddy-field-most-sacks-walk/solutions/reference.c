#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* field holds the r rows one after another, c numbers in each. */
int most_sacks(int r, int c, const int* field) {
    int* best = (int*)calloc(c, sizeof(int));
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            int came = best[j];
            if (j > 0 && best[j - 1] > came) came = best[j - 1];
            best[j] = came + field[i * c + j];
        }
    }
    int answer = best[c - 1];
    free(best);
    return answer;
}

int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    int* field = (int*)malloc(sizeof(int) * r * c);
    for (int i = 0; i < r * c; i++) scanf("%d", &field[i]);
    printf("%d\n", most_sacks(r, c, field));
    free(field);
    return 0;
}
