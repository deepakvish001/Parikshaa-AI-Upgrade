#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* da, ca: minutes and cut-offs of the n onion lots; db, cb: of the m potato lots. Returns the finish, or -1. */
int clean_finish(int s, int n, const int* da, const int* ca, int m, const int* db, const int* cb) {
    const int never = 1000000000;
    static int onion[1005], potato[1005];
    for (int j = 0; j <= m; j++) onion[j] = potato[j] = never;
    for (int i = 0; i <= n; i++) {
        for (int j = 0; j <= m; j++) {
            int first = never, second = never;
            if (i == 0 && j == 0) first = second = 0;
            if (i > 0) {
                first = (onion[j] < potato[j] + s ? onion[j] : potato[j] + s) + da[i - 1];
                if (first > ca[i - 1]) first = never;
            }
            if (j > 0) {
                second = (potato[j - 1] < onion[j - 1] + s ? potato[j - 1] : onion[j - 1] + s) + db[j - 1];
                if (second > cb[j - 1]) second = never;
            }
            onion[j] = first;
            potato[j] = second;
        }
    }
    int best = onion[m] < potato[m] ? onion[m] : potato[m];
    return best >= never ? -1 : best;
}

int main(void) {
    static int da[1005], ca[1005], db[1005], cb[1005];
    int n, m, s;
    if (scanf("%d %d %d", &n, &m, &s) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &da[i]);
    for (int i = 0; i < n; i++) scanf("%d", &ca[i]);
    for (int i = 0; i < m; i++) scanf("%d", &db[i]);
    for (int i = 0; i < m; i++) scanf("%d", &cb[i]);
    printf("%d\n", clean_finish(s, n, da, ca, m, db, cb));
    return 0;
}
