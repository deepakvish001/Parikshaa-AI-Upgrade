#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int can_reach(int n, int (*jars)[3], const int* target) {
    int best[3] = {0, 0, 0};
    for (int i = 0; i < n; i++) {
        if (jars[i][0] > target[0] || jars[i][1] > target[1] || jars[i][2] > target[2]) continue;
        for (int k = 0; k < 3; k++) {
            if (jars[i][k] > best[k]) best[k] = jars[i][k];
        }
    }
    return best[0] == target[0] && best[1] == target[1] && best[2] == target[2];
}

int main(void) {
    int n;
    int target[3];
    if (scanf("%d %d %d %d", &n, &target[0], &target[1], &target[2]) != 4) return 0;
    int (*jars)[3] = malloc(n * sizeof *jars);
    for (int i = 0; i < n; i++) scanf("%d %d %d", &jars[i][0], &jars[i][1], &jars[i][2]);
    puts(can_reach(n, jars, target) ? "YES" : "NO");
    free(jars);
    return 0;
}
