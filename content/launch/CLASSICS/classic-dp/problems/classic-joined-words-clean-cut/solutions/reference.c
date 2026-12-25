#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return 1 if text can be cut into the k words, else 0. */
int can_split(const char* text, int k, char words[][21]) {
    int n = strlen(text);
    char* ok = (char*)calloc(n + 1, 1);
    ok[0] = 1;
    for (int start = 0; start < n; start++) {
        if (!ok[start]) continue;
        for (int i = 0; i < k; i++) {
            int len = strlen(words[i]);
            if (start + len <= n && !ok[start + len] && memcmp(text + start, words[i], len) == 0) ok[start + len] = 1;
        }
    }
    int answer = ok[n];
    free(ok);
    return answer;
}

static char text[1105];
static char words[1005][21];

int main(void) {
    int k;
    if (scanf("%1100s %d", text, &k) != 2) return 0;
    for (int i = 0; i < k; i++) scanf("%20s", words[i]);
    puts(can_split(text, k, words) ? "yes" : "no");
    return 0;
}
