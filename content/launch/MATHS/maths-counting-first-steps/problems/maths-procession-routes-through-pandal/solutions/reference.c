#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Walk from (0, 0) to (h, w) through (p, q), only down or right. Returns the count mod 1000000007. */
int routes(int h, int w, int p, int q) {
    const int mod = 1000000007;
    int* ways = (int*)calloc(w + 1, sizeof(int));
    ways[0] = 1;
    for (int i = 0; i <= h; i++) {
        for (int j = 0; j <= w; j++) {
            if (!((i <= p && j <= q) || (i >= p && j >= q))) ways[j] = 0;
            else if (j > 0) ways[j] = (ways[j] + ways[j - 1]) % mod;
        }
    }
    int answer = ways[w];
    free(ways);
    return answer;
}

int main(void) {
    int h, w, p, q;
    if (scanf("%d %d %d %d", &h, &w, &p, &q) != 4) return 0;
    printf("%d\n", routes(h, w, p, q));
    return 0;
}
