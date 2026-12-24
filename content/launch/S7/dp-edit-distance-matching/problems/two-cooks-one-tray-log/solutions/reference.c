#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fewest_wrong(const char* a, const char* b, const char* c) {
    int n = strlen(a), m = strlen(b);
    int* row = (int*)calloc(m + 1, sizeof(int));
    for (int j = 1; j <= m; j++) row[j] = row[j - 1] + (b[j - 1] != c[j - 1]);
    for (int i = 1; i <= n; i++) {
        row[0] += a[i - 1] != c[i - 1];
        for (int j = 1; j <= m; j++) {
            char z = c[i + j - 1];
            int up = row[j] + (a[i - 1] != z), left = row[j - 1] + (b[j - 1] != z);
            row[j] = up < left ? up : left;
        }
    }
    int answer = row[m];
    free(row);
    return answer;
}

static char first[1005], second[1005], third[2005];

int main(void) {
    if (scanf("%1004s %1004s %2004s", first, second, third) != 3) return 0;
    printf("%d\n", fewest_wrong(first, second, third));
    return 0;
}
