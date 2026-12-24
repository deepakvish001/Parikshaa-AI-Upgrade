#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fewest_reprints(const char* a, const char* b, const char* c) {
    int n = strlen(a), m = strlen(b);
    int row[1001] = {0};
    for (int i = 0; i <= n; i++) {
        for (int j = 0; j <= m; j++) {
            if (i + j == 0) continue;
            char page = c[i + j - 1];
            int from_a = i ? row[j] + (a[i - 1] != page) : 1000000000;
            int from_b = j ? row[j - 1] + (b[j - 1] != page) : 1000000000;
            row[j] = from_a < from_b ? from_a : from_b;
        }
    }
    return row[m];
}

int main(void) {
    static char a[1005], b[1005], c[2005];
    if (scanf("%1000s %1000s %2000s", a, b, c) != 3) return 0;
    printf("%d\n", fewest_reprints(a, b, c));
    return 0;
}
