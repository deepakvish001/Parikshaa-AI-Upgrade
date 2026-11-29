#include <stdio.h>
#include <string.h>

/* Return 1 if the word w starts with the piece p, else 0. */
int starts_with(const char *w, const char *p) {
    /* TODO: your code here */
    return 0;
}

/* Return 1 if the word w ends with the piece p, else 0. */
int ends_with(const char *w, const char *p) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static char w[64], p[64];
    while (t--) {
        scanf("%63s %63s", w, p);
        int a = starts_with(w, p), b = ends_with(w, p);
        if (a && b) puts("BOTH");
        else if (a) puts("START");
        else if (b) puts("END");
        else puts("NONE");
    }
    return 0;
}
