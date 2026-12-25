#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int root(int* parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

/* Pair i is (a[i], b[i]), places counted from 1. Turn s into the smallest word, in place. */
void smallest_shelf(char* s, int m, const int* a, const int* b) {
    int n = (int)strlen(s);
    int* parent = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) parent[i] = i;
    for (int i = 0; i < m; i++) parent[root(parent, a[i] - 1)] = root(parent, b[i] - 1);
    int(*have)[26] = calloc(n, sizeof(*have));
    int* next_letter = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) have[root(parent, i)][s[i] - 'a']++;
    for (int i = 0; i < n; i++) {
        int r = root(parent, i);
        while (have[r][next_letter[r]] == 0) next_letter[r]++;
        s[i] = (char)('a' + next_letter[r]);
        have[r][next_letter[r]]--;
    }
    free(parent);
    free(have);
    free(next_letter);
}

int main(void) {
    static char s[100005];
    static int a[50005], b[50005];
    int m;
    if (scanf("%100000s %d", s, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    smallest_shelf(s, m, a, b);
    printf("%s\n", s);
    return 0;
}
