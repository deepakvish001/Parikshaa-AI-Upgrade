#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes into pick the indexes of the words made of other words, and returns how many. */
int joined_names(int n, char words[][64], int* pick) {
    int total = 1;
    for (int i = 0; i < n; i++) total += (int)strlen(words[i]);
    int* child = (int*)calloc((size_t)total * 26, sizeof(int));
    char* ends = (char*)calloc(total, 1);
    int used = 1;
    for (int i = 0; i < n; i++) {
        int node = 0;
        for (int k = 0; words[i][k]; k++) {
            int key = node * 26 + words[i][k] - 'a';
            if (!child[key]) child[key] = used++;
            node = child[key];
        }
        ends[node] = 1;
    }
    int count = 0;
    for (int i = 0; i < n; i++) {
        const char* word = words[i];
        int len = (int)strlen(word);
        char good[64] = {0};
        good[len] = 1;
        for (int start = len - 1; start >= 0; start--) {
            int node = 0;
            for (int end = start + 1; end <= len; end++) {
                node = child[node * 26 + word[end - 1] - 'a'];
                if (!node) break;
                if (ends[node] && good[end] && end - start < len) {
                    good[start] = 1;
                    break;
                }
            }
        }
        if (good[0]) pick[count++] = i;
    }
    free(child);
    free(ends);
    return count;
}

static char words[10005][64];
static int pick[10005];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%63s", words[i]);
    int count = joined_names(n, words, pick);
    printf("%d\n", count);
    for (int i = 0; i < count; i++) printf("%s\n", words[pick[i]]);
    return 0;
}
