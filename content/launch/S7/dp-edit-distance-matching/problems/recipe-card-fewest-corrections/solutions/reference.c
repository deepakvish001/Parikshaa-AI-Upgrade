#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fewest_fixes(const char* a, const char* b) {
    int n = strlen(a), m = strlen(b);
    int* row = (int*)malloc((m + 1) * sizeof(int));
    for (int j = 0; j <= m; j++) row[j] = j;
    for (int i = 1; i <= n; i++) {
        int diag = row[0];
        row[0] = i;
        for (int j = 1; j <= m; j++) {
            int best = diag + (a[i - 1] != b[j - 1]);
            diag = row[j];
            if (diag + 1 < best) best = diag + 1;
            if (row[j - 1] + 1 < best) best = row[j - 1] + 1;
            row[j] = best;
        }
    }
    int answer = row[m];
    free(row);
    return answer;
}

static char first[1005], second[1005];

int main(void) {
    if (scanf("%1004s %1004s", first, second) != 2) return 0;
    printf("%d\n", fewest_fixes(first, second));
    return 0;
}
