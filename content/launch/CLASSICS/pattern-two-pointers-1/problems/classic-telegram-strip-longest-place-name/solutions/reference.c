#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns a pointer to the chosen name, or "-". */
const char* longest_name(const char* s, int k, char words[][101]) {
    const char* best = "";
    size_t best_len = 0;
    for (int i = 0; i < k; i++) {
        const char* w = words[i];
        size_t len = strlen(w), j = 0;
        for (const char* p = s; *p; p++)
            if (j < len && w[j] == *p) j++;
        if (j == len && (len > best_len || (len == best_len && strcmp(w, best) < 0))) {
            best = w;
            best_len = len;
        }
    }
    return best_len ? best : "-";
}

int main(void) {
    static char s[5005];
    static char words[1000][101];
    int k;
    if (scanf("%5000s %d", s, &k) != 2) return 0;
    for (int i = 0; i < k; i++) scanf("%100s", words[i]);
    printf("%s\n", longest_name(s, k, words));
    return 0;
}
