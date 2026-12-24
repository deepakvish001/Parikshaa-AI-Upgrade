#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* c[i] is the price of the cut after square i (counting from 0). */
long long cheapest_cuts(const char* s, const int* c) {
    int n = (int)strlen(s);
    static char pal[2005];
    static long long before[2005], best[2005];
    for (int j = 0; j < n; j++) {
        if (j > 0) before[j] = best[j - 1] + c[j - 1];
        long long low = before[j];
        for (int i = 0; i < j; i++) {
            pal[i] = s[i] == s[j] && (j - i < 3 || pal[i + 1]);
            if (pal[i] && before[i] < low) low = before[i];
        }
        pal[j] = 1;
        best[j] = low;
    }
    return best[n - 1];
}

int main(void) {
    static char s[2005];
    static int c[2005];
    if (scanf("%2004s", s) != 1) return 0;
    int n = (int)strlen(s);
    for (int i = 0; i + 1 < n; i++) scanf("%d", &c[i]);
    printf("%lld\n", cheapest_cuts(s, c));
    return 0;
}
