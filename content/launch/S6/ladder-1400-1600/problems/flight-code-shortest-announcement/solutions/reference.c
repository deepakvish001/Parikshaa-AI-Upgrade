#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_text(const void* a, const void* b) {
    return strcmp(*(char* const*)a, *(char* const*)b);
}
/* Return the total number of letters spoken. */
long long letters_spoken(int n, char** codes) {
    qsort(codes, n, sizeof(char*), by_text);
    int* share = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i < n; i++) {
        const char* a = codes[i - 1];
        const char* b = codes[i];
        int k = 0;
        while (a[k] && b[k] && a[k] == b[k]) k++;
        share[i] = k;
    }
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int need = (share[i] > share[i + 1] ? share[i] : share[i + 1]) + 1;
        int length = (int)strlen(codes[i]);
        total += need < length ? need : length;
    }
    free(share);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char** codes = (char**)malloc(n * sizeof(char*));
    for (int i = 0; i < n; i++) {
        char word[25];
        scanf("%24s", word);
        codes[i] = (char*)malloc(strlen(word) + 1);
        strcpy(codes[i], word);
    }
    printf("%lld\n", letters_spoken(n, codes));
    return 0;
}
