#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void z_array(const char* s, int len, int* z) {
    z[0] = 0;
    for (int i = 1, left = 0, right = 0; i < len; i++) {
        z[i] = 0;
        if (i < right) z[i] = right - i < z[i - left] ? right - i : z[i - left];
        while (i + z[i] < len && s[z[i]] == s[i + z[i]]) z[i]++;
        if (i + z[i] > right) {
            left = i;
            right = i + z[i];
        }
    }
}

/* Returns the count and writes the first position (or -1). */
int near_matches(const char* text, const char* word, int* first) {
    int n = strlen(text), m = strlen(word), len = n + m + 1, found = 0;
    char* a = (char*)malloc(len + 1);
    char* b = (char*)malloc(len + 1);
    int* ahead = (int*)malloc(len * sizeof(int));
    int* behind = (int*)malloc(len * sizeof(int));
    for (int i = 0; i < m; i++) a[i] = word[i], b[i] = word[m - 1 - i];
    a[m] = b[m] = '#';
    for (int i = 0; i < n; i++) a[m + 1 + i] = text[i], b[m + 1 + i] = text[n - 1 - i];
    z_array(a, len, ahead);
    z_array(b, len, behind);
    *first = -1;
    for (int i = 0; i + m <= n; i++) {
        if (ahead[m + 1 + i] + behind[m + 1 + n - m - i] >= m - 1) {
            found++;
            if (*first < 0) *first = i + 1;
        }
    }
    free(a);
    free(b);
    free(ahead);
    free(behind);
    return found;
}

int main(void) {
    static char text[200005], word[200005];
    if (scanf("%200000s %200000s", text, word) != 2) return 0;
    int first;
    int found = near_matches(text, word, &first);
    printf("%d %d\n", found, first);
    return 0;
}
