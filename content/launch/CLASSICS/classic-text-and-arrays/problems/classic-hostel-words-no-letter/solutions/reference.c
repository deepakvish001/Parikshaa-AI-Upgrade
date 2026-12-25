#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the largest product of lengths of two words with no common letter. */
int best_pair(int n, char** words) {
    int* masks = (int*)calloc(n, sizeof(int));
    int* len = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++)
        for (; words[i][len[i]]; len[i]++) masks[i] |= 1 << (words[i][len[i]] - 'a');
    int best = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < i; j++)
            if ((masks[i] & masks[j]) == 0 && len[i] * len[j] > best) best = len[i] * len[j];
    free(masks);
    free(len);
    return best;
}

static char buffer[1005];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char** words = (char**)malloc(n * sizeof(char*));
    for (int i = 0; i < n; i++) {
        if (scanf("%1001s", buffer) != 1) return 0;
        words[i] = (char*)malloc(strlen(buffer) + 1);
        strcpy(words[i], buffer);
    }
    printf("%d\n", best_pair(n, words));
    return 0;
}
