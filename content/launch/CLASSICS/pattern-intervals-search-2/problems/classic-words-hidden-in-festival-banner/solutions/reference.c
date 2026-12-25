#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes 'Y' or 'N' for each of the q words into answer, then a zero byte. */
void hidden_words(const char* banner, int q, char** words, char* answer) {
    int n = (int)strlen(banner);
    int count[26] = {0}, used[26] = {0};
    int* where[26];
    for (int i = 0; i < n; i++) count[banner[i] - 'a']++;
    for (int c = 0; c < 26; c++) where[c] = (int*)malloc((count[c] + 1) * sizeof(int));
    for (int i = 0; i < n; i++) {
        int c = banner[i] - 'a';
        where[c][used[c]++] = i;
    }
    for (int w = 0; w < q; w++) {
        int last = -1;
        char found = 'Y';
        for (const char* p = words[w]; *p; p++) {
            int c = *p - 'a';
            int lo = 0, hi = count[c];
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (where[c][mid] > last) hi = mid;
                else lo = mid + 1;
            }
            if (lo == count[c]) {
                found = 'N';
                break;
            }
            last = where[c][lo];
        }
        answer[w] = found;
    }
    answer[q] = 0;
    for (int c = 0; c < 26; c++) free(where[c]);
}

int main(void) {
    static char banner[100005], pool[200005], answer[30005];
    static char* words[30005];
    int q;
    if (scanf("%100000s %d", banner, &q) != 2) return 0;
    char* next = pool;
    for (int i = 0; i < q; i++) {
        words[i] = next;
        if (scanf("%s", next) != 1) return 0;
        next += strlen(next) + 1;
    }
    hidden_words(banner, q, words, answer);
    printf("%s\n", answer);
    return 0;
}
