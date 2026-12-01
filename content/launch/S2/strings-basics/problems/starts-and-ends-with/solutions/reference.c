#include <stdio.h>
#include <string.h>

/* A piece longer than the word can never fit, so check the length first. */
int starts_with(const char *w, const char *p) {
    int n = (int)strlen(w), m = (int)strlen(p);
    if (m > n) return 0;
    return strncmp(w, p, m) == 0;
}

/* The last m characters of w start at index n - m. */
int ends_with(const char *w, const char *p) {
    int n = (int)strlen(w), m = (int)strlen(p);
    if (m > n) return 0;
    return strcmp(w + (n - m), p) == 0;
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
