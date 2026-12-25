#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int shortest_row(const char* s) {
    int total = 0, stuck = 1, n = 0;
    for (; s[n]; n++) {
        total = (total + (s[n] == 'M' ? 1 : 2)) % 3;
        if (n > 0 && s[n] == s[n - 1]) stuck = 0;
    }
    if (stuck) return n;
    return total == 0 ? 2 : 1;
}

int main(void) {
    static char s[200005];
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        if (scanf("%200001s", s) != 1) break;
        printf("%d\n", shortest_row(s));
    }
    return 0;
}
