#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char name[200005];

int main(void) {
    long long have[26], w;   /* have[c]: pieces of letter 'a' + c; w: blank pieces */
    if (scanf("%200000s", name) != 1) return 0;
    for (int c = 0; c < 26; c++) scanf("%lld", &have[c]);
    scanf("%lld", &w);
    long long ans = 0;
    /* TODO: the most boards that each show the whole name */
    printf("%lld\n", ans);
    return 0;
}
