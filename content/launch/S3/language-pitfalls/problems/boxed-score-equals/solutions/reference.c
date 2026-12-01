#include <stdio.h>
#include <string.h>

/* Names are char arrays, so they are compared with strcmp, never with == (which would
   compare 2 addresses). */
static char nameA[20000][12], nameB[20000][12];
static int ptsA[20000], ptsB[20000];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++)
        if (scanf("%11s %d", nameA[i], &ptsA[i]) != 2) return 0;
    for (int i = 0; i < n; i++)
        if (scanf("%11s %d", nameB[i], &ptsB[i]) != 2) return 0;
    int sameName = 0, samePoints = 0, sameBoth = 0;
    for (int i = 0; i < n; i++) {
        int nameEq = strcmp(nameA[i], nameB[i]) == 0;
        int ptsEq = ptsA[i] == ptsB[i];
        sameName += nameEq;
        samePoints += ptsEq;
        sameBoth += nameEq && ptsEq;
    }
    printf("%d %d %d\n", sameName, samePoints, sameBoth);
    return 0;
}
