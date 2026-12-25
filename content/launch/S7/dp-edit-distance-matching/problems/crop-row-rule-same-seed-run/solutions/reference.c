#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int follows_plan(const char* p, const char* s) {
    int m = strlen(s);
    char* row = (char*)calloc(m + 1, 1);
    row[0] = 1;
    for (; *p; p++) {
        if (*p == '*') {
            int run = 0, before = row[0];
            for (int j = 1; j <= m; j++) {
                run = before || (run && j > 1 && s[j - 1] == s[j - 2]);
                before = row[j];
                row[j] = row[j] || run;
            }
        } else {
            for (int j = m; j > 0; j--) row[j] = row[j - 1] && (*p == '?' || *p == s[j - 1]);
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
    printf("%s\n", follows_plan(first, second) ? "YES" : "NO");
    return 0;
}
