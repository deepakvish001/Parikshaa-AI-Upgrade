#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fewest_peeled(const char* s) {
    int n = (int)strlen(s);
    int* cost = (int*)calloc(n, sizeof(int));
    for (int i = n - 2; i >= 0; i--) {
        int inside = 0, left = 0;
        for (int j = i + 1; j < n; j++) {
            int below = cost[j];
            if (s[j] == s[i]) left = inside;
            else left = (below < left ? below : left) + 1;
            cost[j] = left;
            inside = below;
        }
    }
    int answer = cost[n - 1];
    free(cost);
    return answer;
}

int main(void) {
    static char s[2005];
    if (scanf("%2004s", s) != 1) return 0;
    printf("%d\n", fewest_peeled(s));
    return 0;
}
