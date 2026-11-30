#include <stdio.h>
#include <string.h>

static char a[400010], b[400010];

/* Return the fewest letters to delete in total (some from a, some from b) so that what is
   left of a and what is left of b are anagrams of each other. */
int letters_to_delete(const char *a, const char *b) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        scanf("%400005s %400005s", a, b);
        printf("%d\n", letters_to_delete(a, b));
    }
    return 0;
}
