#include <stdio.h>
#include <string.h>

static char s[100005];

/* Fill 26 counts: box i counts the letter 'a' + i, small or capital. Skip everything that is not a letter. */
void letter_counts(const char *s, int cnt[26]) {
    for (int i = 0; i < 26; i++) cnt[i] = 0;
    /* TODO: your code here */
}

/* Return the box with the biggest count (the earlier box on a tie), or -1 if every box is 0. */
int best_index(const int cnt[26]) {
    /* TODO: your code here */
    return -1;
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
