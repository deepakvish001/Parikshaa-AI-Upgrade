#include <stdio.h>
#include <string.h>

/* Return "STRONG", or the first rule that fails, in this order:
   "SHORT", "NO_UPPER", "NO_LOWER", "NO_DIGIT", "NO_SPECIAL".
   Only the 8 symbols !@#$%^&* count as special. */
const char *check_password(const char *p) {
    /* TODO: your code here */
    return "";
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static char p[64];
    while (t--) {
        scanf("%63s", p);
        puts(check_password(p));
    }
    return 0;
}
