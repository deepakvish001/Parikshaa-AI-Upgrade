#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* kind[i] is 1 (take) or 2 (return), student[i] is who. Returns the glasses opened and writes the most uses. */
int glass_use(int q, const int* kind, const int* student, int* most) {
    int* pile = (int*)calloc(q, sizeof(int));
    int* uses = (int*)calloc(q, sizeof(int));
    static int held[100001];
    int top = 0, glasses = 0, best = 0;
    for (int i = 0; i < q; i++) {
        if (kind[i] == 1) {
            if (top == 0) pile[top++] = glasses++;
            int g = pile[--top];
            uses[g]++;
            if (uses[g] > best) best = uses[g];
            held[student[i]] = g;
        } else {
            pile[top++] = held[student[i]];
        }
    }
    free(pile);
    free(uses);
    *most = best;
    return glasses;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int* kind = (int*)malloc(q * sizeof(int));
    int* student = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d", &kind[i], &student[i]);
    int most;
    int glasses = glass_use(q, kind, student, &most);
    printf("%d %d\n", glasses, most);
    free(kind);
    free(student);
    return 0;
}
