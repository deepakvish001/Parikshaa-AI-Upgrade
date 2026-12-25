#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* lists holds r sorted rows of c codes, row after row. Returns the smallest code in all rows, or -1. */
int common_village(int r, int c, const int* lists) {
    int* at = (int*)calloc(r, sizeof(int));
    int answer = -1;
    for (int k = 0; k < c; k++) {
        int x = lists[k];
        int everywhere = 1, finished = 0;
        for (int i = 1; i < r; i++) {
            const int* row = lists + (size_t)i * c;
            while (at[i] < c && row[at[i]] < x) at[i]++;
            if (at[i] == c) {
                finished = 1;
                everywhere = 0;
                break;
            }
            if (row[at[i]] != x) {
                everywhere = 0;
                break;
            }
        }
        if (everywhere) {
            answer = x;
            break;
        }
        if (finished) break;
    }
    free(at);
    return answer;
}

int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    int* lists = (int*)malloc((size_t)r * c * sizeof(int));
    for (int i = 0; i < r * c; i++) scanf("%d", &lists[i]);
    printf("%d\n", common_village(r, c, lists));
    free(lists);
    return 0;
}
