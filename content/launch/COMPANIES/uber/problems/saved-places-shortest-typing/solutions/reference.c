#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char** g_names;
static int* g_score;

static int better_first(const void* pa, const void* pb) {
    int a = *(const int*)pa, b = *(const int*)pb;
    if (g_score[a] != g_score[b]) return g_score[a] > g_score[b] ? -1 : 1;
    return strcmp(g_names[a], g_names[b]);
}

/* names[i] and score[i] describe place i. Write one number per place into answer. */
void letters_needed(int n, int k, char** names, int* score, int* answer) {
    int total = 1;
    for (int i = 0; i < n; i++) total += strlen(names[i]);
    int* order = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) order[i] = i;
    g_names = names;
    g_score = score;
    qsort(order, n, sizeof(int), better_first);
    int(*child)[26] = calloc(total, sizeof *child);
    int* count = (int*)calloc(total, sizeof(int));
    int used = 1;
    for (int at = 0; at < n; at++) {
        int i = order[at], node = 0, best = -1;
        if (count[0] < k) best = 0;
        count[0]++;
        for (int depth = 1; names[i][depth - 1]; depth++) {
            int c = names[i][depth - 1] - 'a';
            if (!child[node][c]) child[node][c] = used++;
            node = child[node][c];
            if (best < 0 && count[node] < k) best = depth;
            count[node]++;
        }
        answer[i] = best;
    }
    free(order);
    free(child);
    free(count);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    char** names = (char**)malloc(n * sizeof(char*));
    int* score = (int*)malloc(n * sizeof(int));
    int* answer = (int*)malloc(n * sizeof(int));
    static char word[200005];
    for (int i = 0; i < n; i++) {
        scanf("%200000s %d", word, &score[i]);
        names[i] = (char*)malloc(strlen(word) + 1);
        strcpy(names[i], word);
    }
    letters_needed(n, k, names, score, answer);
    for (int i = 0; i < n; i++) printf("%d ", answer[i]);
    printf("\n");
    return 0;
}
