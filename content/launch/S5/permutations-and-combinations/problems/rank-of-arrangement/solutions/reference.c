#include <stdio.h>
#include <string.h>

static long long fact[21];

/* w[0..m-1] has different letters. Returns its position (counting from 1) in the
   dictionary-order list of all arrangements of its letters. */
long long rank_of(const char *w, int m) {
    if (m == 0) return 1;
    int smaller = 0;
    for (int j = 1; j < m; j++)
        if (w[j] < w[0]) smaller++;
    return smaller * fact[m - 1] + rank_of(w + 1, m - 1);
}

int main(void) {
    int t;
    char w[32];
    fact[0] = 1;
    for (int i = 1; i <= 20; i++) fact[i] = fact[i - 1] * i;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        scanf("%31s", w);
        printf("%lld\n", rank_of(w, (int)strlen(w)));
    }
    return 0;
}
