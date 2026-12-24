#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_splits(const char* p, const char* s) {
    const int mod = 1000000007;
    int m = strlen(s);
    int* row = (int*)calloc(m + 1, sizeof(int));
    row[0] = 1;
    for (; *p; p++) {
        if (*p == '*') {
            for (int j = 1; j <= m; j++) row[j] = (row[j] + row[j - 1]) % mod;
        } else {
            for (int j = m; j > 0; j--) row[j] = (*p == '?' || *p == s[j - 1]) ? row[j - 1] : 0;
            row[0] = 0;
        }
    }
    int answer = row[m];
    free(row);
    return answer;
}

static char first[1005], second[1005];

int main(void) {
    if (scanf("%1004s %1004s", first, second) != 2) return 0;
    printf("%d\n", count_splits(first, second));
    return 0;
}
