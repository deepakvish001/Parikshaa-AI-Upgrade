#include <stdio.h>
#include <string.h>

static char s[100005];

/* 26 boxes, one per letter. A capital is first turned into its small letter; other characters are skipped. */
void letter_counts(const char *s, int cnt[26]) {
    for (int i = 0; i < 26; i++) cnt[i] = 0;
    for (int i = 0; s[i] != '\0'; i++) {
        char c = s[i];
        if (c >= 'A' && c <= 'Z') c = (char)(c - 'A' + 'a');
        if (c >= 'a' && c <= 'z') cnt[c - 'a']++;
    }
}

/* The box with the biggest count; strict > keeps the earlier letter on a tie. -1 if every box is 0. */
int best_index(const int cnt[26]) {
    int best = -1, best_count = 0;
    for (int i = 0; i < 26; i++) {
        if (cnt[i] > best_count) {
            best = i;
            best_count = cnt[i];
        }
    }
    return best;
}

int main(void) {
    int cnt[26];
    if (fgets(s, sizeof s, stdin) == NULL) return 0;
    s[strcspn(s, "\r\n")] = '\0';
    letter_counts(s, cnt);
    int b = best_index(cnt);
    if (b == -1) printf("NONE\n");
    else printf("%c %d\n", 'a' + b, cnt[b]);
    return 0;
}
