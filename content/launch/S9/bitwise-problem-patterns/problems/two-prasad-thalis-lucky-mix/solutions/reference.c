#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* queries[i] is {a, b, k}. Write the fewest ladoos to add for each into answers. */
void fewest_ladoos(int q, const long long queries[][3], long long* answers) {
    const long long NONE = 0x7fffffffffffffffLL;
    for (int i = 0; i < q; i++) {
        long long a = queries[i][0], b = queries[i][1], k = queries[i][2];
        long long best[4] = {0, NONE, NONE, NONE};
        for (int bit = 60; bit >= 0; bit--) {
            int lowA = (a >> bit) & 1, lowB = (b >> bit) & 1, one = (k >> bit) & 1;
            long long after[4] = {NONE, NONE, NONE, NONE};
            for (int state = 0; state < 4; state++) {
                if (best[state] == NONE) continue;
                for (int x = 0; x < 2; x++) {
                    int y = x ^ one;
                    if ((!(state & 1) && x < lowA) || (!(state & 2) && y < lowB)) continue;
                    int to = state | (x > lowA ? 1 : 0) | (y > lowB ? 2 : 0);
                    long long value = 2 * best[state] + (x & y);
                    if (value < after[to]) after[to] = value;
                }
            }
            for (int s = 0; s < 4; s++) best[s] = after[s];
        }
        long long shared = best[0];
        for (int s = 1; s < 4; s++)
            if (best[s] < shared) shared = best[s];
        answers[i] = (k - a) + 2 * shared - b;
    }
}

int main(void) {
    static long long queries[2000][3], answers[2000];
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int i = 0; i < q; i++)
        for (int j = 0; j < 3; j++) scanf("%lld", &queries[i][j]);
    fewest_ladoos(q, (const long long(*)[3])queries, answers);
    for (int i = 0; i < q; i++) printf("%lld\n", answers[i]);
    return 0;
}
