#include <stdio.h>
#include <string.h>

static char a[100010], b[100010];

/* Return 1 if a and b use the same letters the same number of times, else 0. */
int is_anagram(const char *a, const char *b) {
    if (strlen(a) != strlen(b)) return 0;
    int cnt[26] = {0};
    for (int i = 0; a[i] != '\0'; i++) cnt[a[i] - 'a']++;
    for (int i = 0; b[i] != '\0'; i++) cnt[b[i] - 'a']--;
    for (int k = 0; k < 26; k++) {
        if (cnt[k] != 0) return 0;
    }
    return 1;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        scanf("%100005s %100005s", a, b);
        puts(is_anagram(a, b) ? "YES" : "NO");
    }
    return 0;
}
