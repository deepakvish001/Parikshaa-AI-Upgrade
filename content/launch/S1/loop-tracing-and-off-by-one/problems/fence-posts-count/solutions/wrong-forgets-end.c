#include <stdio.h>

int main(void) {
    int L, g;
    if (scanf("%d %d", &L, &g) != 2) return 0;
    /* "L metres, a post every g metres, so L / g posts": counts the gaps, not the posts.
       The post at one end is forgotten, so the answer is 1 short every time. */
    printf("%d\n", L / g);
    return 0;
}
