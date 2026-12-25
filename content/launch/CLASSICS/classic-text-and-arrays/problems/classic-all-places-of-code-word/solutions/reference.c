#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the 1-based start positions of word in tape into found, and returns how many. */
int pattern_starts(const char* tape, const char* word, int* found) {
    int n = (int)strlen(tape), m = (int)strlen(word);
    int* pi = (int*)calloc(m, sizeof(int));
    for (int i = 1; i < m; i++) {
        int k = pi[i - 1];
        while (k > 0 && word[i] != word[k]) k = pi[k - 1];
        if (word[i] == word[k]) k++;
        pi[i] = k;
    }
    int count = 0, j = 0;
    for (int i = 0; i < n; i++) {
        while (j > 0 && tape[i] != word[j]) j = pi[j - 1];
        if (tape[i] == word[j]) j++;
        if (j == m) {
            found[count++] = i - m + 2;
            j = pi[j - 1];
        }
    }
    free(pi);
    return count;
}

int main(void) {
    static char t[100005], w[100005];
    static int found[100005];
    if (scanf("%100000s %100000s", t, w) != 2) return 0;
    int count = pattern_starts(t, w, found);
    printf("%d\n", count);
    for (int i = 0; i < count; i++) printf("%d%c", found[i], i + 1 < count ? ' ' : '\n');
    return 0;
}
