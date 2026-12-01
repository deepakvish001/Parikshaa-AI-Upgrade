#include <stdio.h>
#include <string.h>

static char t[200005], p[200005];

int main(void) {
    if (scanf("%200000s %200000s", t, p) != 2) return 0;
    /* TODO: find the shortest piece of t that holds every letter of p (with its count),
       the leftmost one on a tie, or NONE */
    puts("");
    return 0;
}
