#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int longest_repeat(const char* s, int g) {
    int n = strlen(s);
    int* row = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) {
        int diag = 0;
        for (int j = 1; j <= n; j++) {
            int up = row[j];
            if (j - i >= g && s[j - 1] == s[i - 1]) row[j] = diag + 1;
            else if (row[j - 1] > row[j]) row[j] = row[j - 1];
            diag = up;
        }
    }
    int answer = row[n];
    free(row);
    return answer;
}

int main(void) {
    static char s[2100];
    int g;
    if (scanf("%2099s %d", s, &g) != 2) return 0;
    printf("%d\n", longest_repeat(s, g));
    return 0;
}
