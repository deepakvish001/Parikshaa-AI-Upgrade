#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int value(int d, int place) {
    if (place % 3 == 0) {
        int t = d * 3;
        return t / 10 + t % 10;
    }
    return d;
}

/* Returns the smallest digit that works (or -1) and writes how many digits work. */
int fit_digit(const char* code, int* ways) {
    int n = (int)strlen(code), hole = 0;
    long long total = 0;
    for (int place = 1; place <= n; place++) {
        char ch = code[n - place];
        if (ch == '?') hole = place;
        else total += value(ch - '0', place);
    }
    int first = -1, found = 0;
    for (int d = 0; d < 10; d++) {
        if ((total + value(d, hole)) % 10 == 0) {
            if (found == 0) first = d;
            found++;
        }
    }
    *ways = found;
    return first;
}

int main(void) {
    static char code[100005];
    if (scanf("%100000s", code) != 1) return 0;
    int ways;
    int first = fit_digit(code, &ways);
    printf("%d %d\n", first, ways);
    return 0;
}
