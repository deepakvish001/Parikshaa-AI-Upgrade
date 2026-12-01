#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char buf[100005];

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    scanf("%100004s", buf);   /* the prize word t */
    /* TODO: read the n tile strings of team A and the m of team B (each into buf, one at a time) */
    long long ans = 0;
    /* TODO: count the pairs whose tiles together are exactly the tiles of t */
    printf("%lld\n", ans);
    return 0;
}
