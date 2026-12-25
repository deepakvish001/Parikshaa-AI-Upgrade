#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int dark[200005], tree[200005], mark[200005], n;

static int total(int i) {
    int s = 0;
    for (; i > 0; i &= i - 1) s += tree[i];
    return s;
}

static void refresh(int i) {
    if (i > n) return;
    int now = dark[i] && !dark[i - 1];
    if (now == mark[i]) return;
    for (int j = i; j <= n; j += j & -j) tree[j] += now - mark[i];
    mark[i] = now;
}

/* request k is type[k] with x[k] (and y[k] for type 2). Writes the answers, returns how many. */
int count_trips(const char* lamps, int q, const int* type, const int* x, const int* y, int* out) {
    n = strlen(lamps);
    for (int i = 1; i <= n; i++) dark[i] = lamps[i - 1] - '0';
    for (int i = 1; i <= n; i++) refresh(i);
    int count = 0;
    for (int k = 0; k < q; k++) {
        if (type[k] == 1) {
            int i = x[k];
            dark[i] ^= 1;
            refresh(i);
            refresh(i + 1);
        } else {
            out[count++] = dark[x[k]] + total(y[k]) - total(x[k]);
        }
    }
    return count;
}

int main(void) {
    static char lamps[200005];
    static int type[50005], x[50005], y[50005], out[50005];
    int size, q;
    if (scanf("%d %d %200000s", &size, &q, lamps) != 3) return 0;
    for (int k = 0; k < q; k++) {
        scanf("%d %d", &type[k], &x[k]);
        if (type[k] == 2) scanf("%d", &y[k]);
    }
    int count = count_trips(lamps, q, type, x, y, out);
    for (int i = 0; i < count; i++) printf("%d\n", out[i]);
    return 0;
}
