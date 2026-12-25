#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char names[12][24];
static char dp[1 << 12][12][256];

int shorter_text(const char* a, const char* b) {
    size_t x = strlen(a), y = strlen(b);
    if (x != y) return x < y;
    return strcmp(a, b) < 0;
}

/* words holds n names. Writes the shortest strip that shows them all into result. */
void shortest_text(int n, char words[][24], char* result) {
    int m = 0;
    for (int i = 0; i < n; i++) {
        int drop = 0;
        for (int j = 0; j < n; j++) {
            if (i == j) continue;
            if (strcmp(words[i], words[j]) == 0) {
                if (j < i) drop = 1;
            } else if (strstr(words[j], words[i]) != NULL) {
                drop = 1;
            }
        }
        if (!drop) strcpy(names[m++], words[i]);
    }
    static int overlap[12][12];
    for (int a = 0; a < m; a++)
        for (int b = 0; b < m; b++) {
            int la = (int)strlen(names[a]), lb = (int)strlen(names[b]);
            int k = (la < lb ? la : lb) - 1;
            while (k > 0 && strncmp(names[a] + la - k, names[b], (size_t)k) != 0) k--;
            overlap[a][b] = k > 0 ? k : 0;
        }
    int full = (1 << m) - 1;
    for (int i = 0; i < m; i++) strcpy(dp[1 << i][i], names[i]);
    for (int mask = 1; mask < full; mask++) {
        for (int last = 0; last < m; last++) {
            if (dp[mask][last][0] == '\0') continue;
            for (int nxt = 0; nxt < m; nxt++) {
                if (!(mask >> nxt & 1)) {
                    char cand[256];
                    strcpy(cand, dp[mask][last]);
                    strcat(cand, names[nxt] + overlap[last][nxt]);
                    char* cur = dp[mask | 1 << nxt][nxt];
                    if (cur[0] == '\0' || shorter_text(cand, cur)) strcpy(cur, cand);
                }
            }
        }
    }
    result[0] = '\0';
    for (int i = 0; i < m; i++)
        if (dp[full][i][0] != '\0' && (result[0] == '\0' || shorter_text(dp[full][i], result)))
            strcpy(result, dp[full][i]);
}

int main(void) {
    int n;
    static char words[12][24];
    char result[256];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%23s", words[i]);
    shortest_text(n, words, result);
    printf("%s\n", result);
    return 0;
}
