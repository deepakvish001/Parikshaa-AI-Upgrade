#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no templates, so we write the same idea twice: once for numbers, once for words. */
long long bigger_num(long long a, long long b) { return a < b ? b : a; }

const char *bigger_word(const char *a, const char *b) { return strcmp(a, b) < 0 ? b : a; }

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int i = 0; i < t; i++) {
        char kind[8], x[32], y[32];
        scanf("%7s %31s %31s", kind, x, y);
        if (strcmp(kind, "num") == 0) {
            printf("%lld\n", bigger_num(strtoll(x, NULL, 10), strtoll(y, NULL, 10)));
        } else {
            printf("%s\n", bigger_word(x, y));
        }
    }
    return 0;
}
