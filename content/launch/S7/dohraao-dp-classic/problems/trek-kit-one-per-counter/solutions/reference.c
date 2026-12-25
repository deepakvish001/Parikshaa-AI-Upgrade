#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Counter i has k[i] items; their rents and comforts follow one another in p and h. */
int choose_kit(int B, int c, const int* k, const int* p, const int* h) {
    static int best[2001], fresh[2001];
    for (int s = 0; s <= B; s++) best[s] = -1;
    best[0] = 0;
    int at = 0;
    for (int i = 0; i < c; i++) {
        for (int s = 0; s <= B; s++) fresh[s] = -1;
        for (int j = 0; j < k[i]; j++, at++)
            for (int s = p[at]; s <= B; s++)
                if (best[s - p[at]] >= 0 && best[s - p[at]] + h[at] > fresh[s]) fresh[s] = best[s - p[at]] + h[at];
        memcpy(best, fresh, sizeof(int) * (B + 1));
    }
    int answer = -1;
    for (int s = 0; s <= B; s++)
        if (best[s] > answer) answer = best[s];
    return answer;
}

int main(void) {
    static int k[50], p[500], h[500];
    int c, B, at = 0;
    if (scanf("%d %d", &c, &B) != 2) return 0;
    for (int i = 0; i < c; i++) {
        scanf("%d", &k[i]);
        for (int j = 0; j < k[i]; j++, at++) scanf("%d %d", &p[at], &h[at]);
    }
    printf("%d\n", choose_kit(B, c, k, p, h));
    return 0;
}
