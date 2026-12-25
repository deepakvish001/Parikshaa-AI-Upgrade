#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_word(const void* a, const void* b) {
    return strcmp((const char*)a, (const char*)b);
}

/* words[0..n-1] are the cards. Return the fewest one-letter moves from start to goal, or -1. */
int min_changes(const char* start, const char* goal, char (*words)[9], int n) {
    qsort(words, n, sizeof(words[0]), by_word);
    if (!bsearch(goal, words, n, sizeof(words[0]), by_word)) return -1;
    char* used = (char*)calloc(n, 1);
    int* order = (int*)malloc((n + 1) * sizeof(int));
    int* moves = (int*)malloc((n + 1) * sizeof(int));
    int count = 0, answer = -1;
    char (*first)[9] = bsearch(start, words, n, sizeof(words[0]), by_word);
    if (first) used[first - words] = 1;
    int length = (int)strlen(start);
    for (int at = -1; at < count && answer < 0; at++) {
        const char* word = at < 0 ? start : words[order[at]];
        int here = at < 0 ? 0 : moves[at];
        char other[9];
        strcpy(other, word);
        for (int i = 0; i < length && answer < 0; i++) {
            for (char letter = 'a'; letter <= 'z'; letter++) {
                other[i] = letter;
                char (*hit)[9] = bsearch(other, words, n, sizeof(words[0]), by_word);
                if (hit && letter != word[i] && !used[hit - words]) {
                    if (strcmp(other, goal) == 0) {
                        answer = here + 1;
                        break;
                    }
                    used[hit - words] = 1;
                    order[count] = (int)(hit - words);
                    moves[count++] = here + 1;
                }
            }
            other[i] = word[i];
        }
    }
    free(used);
    free(order);
    free(moves);
    return answer;
}

int main(void) {
    char start[9], goal[9];
    int n;
    if (scanf("%8s %8s %d", start, goal, &n) != 3) return 0;
    char (*words)[9] = malloc((size_t)n * sizeof(*words));
    for (int i = 0; i < n; i++)
        if (scanf("%8s", words[i]) != 1) return 0;
    printf("%d\n", min_changes(start, goal, words, n));
    free(words);
    return 0;
}
