#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int best_show(const char* a, const char* b, int d) {
    int m = strlen(b);
    const int none = -1000000000;
    int* best = (int*)calloc(m + 1, sizeof(int));
    int* tied = (int*)malloc((m + 1) * sizeof(int));
    for (int j = 0; j <= m; j++) tied[j] = none;
    for (int i = 0; a[i]; i++) {
        int corner = 0, chain = none;
        for (int j = 1; j <= m; j++) {
            int up = best[j], held = tied[j];
            int value = none;
            if (b[j - 1] == a[i]) value = 1 + (corner > chain + d ? corner : chain + d);
            int top = up > best[j - 1] ? up : best[j - 1];
            best[j] = top > value ? top : value;
            tied[j] = value;
            corner = up;
            chain = held;
        }
    }
    int answer = best[m];
    free(best);
    free(tied);
    return answer;
}

int main(void) {
    int d;
    static char a[1600], b[1600];
    if (scanf("%d %1599s %1599s", &d, a, b) != 3) return 0;
    printf("%d\n", best_show(a, b, d));
    return 0;
}
