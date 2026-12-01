#include <stdio.h>
#include <string.h>

static char a[400010], b[400010];

/* The fewest letters to delete from a and b together so that they become anagrams. */
int letters_to_delete(const char *a, const char *b) {
    int cnt[26] = {0};
    for (int i = 0; a[i] != '\0'; i++) cnt[a[i] - 'a']++;
    for (int i = 0; b[i] != '\0'; i++) cnt[b[i] - 'a']--;
    int total = 0;
    for (int k = 0; k < 26; k++) total += cnt[k] < 0 ? -cnt[k] : cnt[k];
    return total;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        scanf("%400005s %400005s", a, b);
        printf("%d\n", letters_to_delete(a, b));
    }
    return 0;
}
