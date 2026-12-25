#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* key, a and b have length q. Write matches, first and last into best[0..2]. */
void longest_run(int q, const char* key, const char* a, const char* b, int* best) {
    int count = 0, first = 0;
    best[0] = best[1] = best[2] = 0;
    for (int i = 0; i < q; i++) {
        if (a[i] == '-' || b[i] == '-') continue;
        if (a[i] == b[i] && a[i] != key[i]) {
            if (count == 0) first = i + 1;
            count++;
            if (count > best[0]) {
                best[0] = count;
                best[1] = first;
                best[2] = i + 1;
            }
        } else {
            count = 0;
        }
    }
}

int main(void) {
    static char key[200005], a[200005], b[200005];
    int q, best[3];
    if (scanf("%d %200000s %200000s %200000s", &q, key, a, b) != 4) return 0;
    longest_run(q, key, a, b, best);
    printf("%d %d %d\n", best[0], best[1], best[2]);
    return 0;
}
