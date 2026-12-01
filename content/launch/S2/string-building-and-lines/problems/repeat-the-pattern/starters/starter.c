#include <stdio.h>
#include <string.h>

static char r[1 << 20];

/* Write k copies of w into res with one '-' between two copies, and no '-' at the start or the end.
   Example: w = "chai", k = 3 gives "chai-chai-chai". End res with '\0'. */
void repeat_pattern(const char *w, int k, char *res) {
    /* TODO: your code here */
    res[0] = '\0';
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char w[32];
    while (t--) {
        int k;
        scanf("%31s %d", w, &k);
        repeat_pattern(w, k, r);
        fputs(r, stdout);
        putchar('\n');
    }
    return 0;
}
