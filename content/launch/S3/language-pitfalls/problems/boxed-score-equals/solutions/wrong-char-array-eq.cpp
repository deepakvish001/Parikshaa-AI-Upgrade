#include <bits/stdc++.h>
using namespace std;

// Bug: the names are read into char arrays (the C way) and compared with ==. An array
// in an == expression turns into the address of its first character, so nameA[i] == nameB[i]
// asks "are these the same place in memory?". They never are, so no name ever matches.
static char nameA[20000][12], nameB[20000][12];
static int ptsA[20000], ptsB[20000];

int main() {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++)
        if (scanf("%11s %d", nameA[i], &ptsA[i]) != 2) return 0;
    for (int i = 0; i < n; i++)
        if (scanf("%11s %d", nameB[i], &ptsB[i]) != 2) return 0;
    int sameName = 0, samePoints = 0, sameBoth = 0;
    for (int i = 0; i < n; i++) {
        const char* x = nameA[i];
        const char* y = nameB[i];
        bool nameEq = x == y;
        bool ptsEq = ptsA[i] == ptsB[i];
        sameName += nameEq;
        samePoints += ptsEq;
        sameBoth += nameEq && ptsEq;
    }
    printf("%d %d %d\n", sameName, samePoints, sameBoth);
    return 0;
}
