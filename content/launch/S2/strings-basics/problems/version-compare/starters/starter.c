#include <stdio.h>
#include <string.h>

/* Return 1 if version a is newer, -1 if version b is newer, 0 if they are the same.
   Compare part by part as numbers; a missing part counts as 0. */
int compare_versions(const char *a, const char *b) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static char a[80], b[80];
    while (t--) {
        scanf("%79s %79s", a, b);
        int c = compare_versions(a, b);
        puts(c > 0 ? "FIRST" : c < 0 ? "SECOND" : "SAME");
    }
    return 0;
}
