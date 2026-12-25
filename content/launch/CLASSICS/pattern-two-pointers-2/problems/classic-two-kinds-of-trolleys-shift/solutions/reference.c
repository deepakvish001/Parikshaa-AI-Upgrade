#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int can_shift(const char* before, const char* after) {
    int n = (int)strlen(before), i = 0, j = 0;
    while (1) {
        while (i < n && before[i] == '_') i++;
        while (j < n && after[j] == '_') j++;
        if (i == n || j == n) return i == n && j == n;
        char kind = before[i];
        if (kind != after[j] || (kind == 'L' && i < j) || (kind == 'R' && i > j)) return 0;
        i++;
        j++;
    }
}

int main(void) {
    static char before[100005], after[100005];
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        if (scanf("%100000s %100000s", before, after) != 2) return 0;
        puts(can_shift(before, after) ? "YES" : "NO");
    }
    return 0;
}
