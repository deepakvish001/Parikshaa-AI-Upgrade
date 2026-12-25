#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int word_len;

static int by_word(const void* a, const void* b) {
    return memcmp(*(const char* const*)a, *(const char* const*)b, word_len);
}

static int by_number(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

/* Writes the 1-based starts where all codes appear joined into found, and returns how many. */
int joined_starts(const char* strip, char** code, int k, int* found) {
    int n = (int)strlen(strip), L = (int)strlen(code[0]);
    word_len = L;
    char** sorted = (char**)malloc(k * sizeof(char*));
    memcpy(sorted, code, k * sizeof(char*));
    qsort(sorted, k, sizeof(char*), by_word);
    int* need = (int*)calloc(k, sizeof(int));
    int* have = (int*)calloc(k, sizeof(int));
    int m = 0;
    for (int i = 0; i < k; i++) {
        if (m == 0 || memcmp(sorted[m - 1], sorted[i], L) != 0) sorted[m++] = sorted[i];
        need[m - 1]++;
    }
    int* at = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i + L <= n; i++) {
        const char* piece = strip + i;
        char** hit = (char**)bsearch(&piece, sorted, m, sizeof(char*), by_word);
        at[i] = hit ? (int)(hit - sorted) : -1;
    }
    int count = 0;
    for (int offset = 0; offset < L; offset++) {
        int left = offset, inside = 0, i;
        for (i = offset; i + L <= n; i += L) {
            int w = at[i];
            if (w < 0) {
                for (; left < i; left += L) have[at[left]]--;
                left = i + L;
                inside = 0;
            } else {
                have[w]++;
                inside++;
                while (have[w] > need[w]) {
                    have[at[left]]--;
                    left += L;
                    inside--;
                }
                if (inside == k) found[count++] = left + 1;
            }
        }
        for (; left < i; left += L) have[at[left]]--;
    }
    qsort(found, count, sizeof(int), by_number);
    free(sorted);
    free(need);
    free(have);
    free(at);
    return count;
}

int main(void) {
    static char s[100005], w[105];
    static int found[100005];
    int k, L;
    if (scanf("%100000s %d %d", s, &k, &L) != 3) return 0;
    char** code = (char**)malloc(k * sizeof(char*));
    for (int i = 0; i < k; i++) {
        if (scanf("%100s", w) != 1) return 0;
        code[i] = (char*)malloc(L + 1);
        strcpy(code[i], w);
    }
    int count = joined_starts(s, code, k, found);
    printf("%d\n", count);
    for (int i = 0; i < count; i++) printf("%d%c", found[i], i + 1 < count ? ' ' : '\n');
    return 0;
}
