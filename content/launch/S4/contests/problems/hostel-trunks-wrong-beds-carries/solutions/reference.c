#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* t[i] is the owner of the trunk under bed i (1..n), 0 if none. t[0] is not used. */
int fewest_carries(int n, const int* t) {
    char* seen = (char*)calloc(n + 1, 1);
    int carries = 0;
    for (int bed = 1; bed <= n; bed++) {
        if (t[bed] != 0 && t[bed] != bed) carries++;
    }
    for (int bed = 1; bed <= n; bed++) {
        int at = bed;
        while (at != 0 && !seen[at] && t[at] != at) {
            seen[at] = 1;
            at = t[at];
            if (at == bed) carries++;
        }
    }
    free(seen);
    return carries;
}

static int trunks[100005];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++) scanf("%d", &trunks[i]);
    printf("%d\n", fewest_carries(n, trunks));
    return 0;
}
