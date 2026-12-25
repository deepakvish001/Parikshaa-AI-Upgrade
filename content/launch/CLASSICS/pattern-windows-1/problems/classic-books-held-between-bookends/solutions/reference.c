#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Check j covers places l[j] to r[j], counted from 1. Write its answer into answer[j]. */
void count_held(const char* s, int q, const int* l, const int* r, int* answer) {
    int n = (int)strlen(s);
    int* books = (int*)calloc((size_t)n + 1, sizeof(int));
    int* left = (int*)malloc((size_t)n * sizeof(int));
    int* right = (int*)malloc((size_t)n * sizeof(int));
    int last = -1;
    for (int i = 0; i < n; i++) {
        if (s[i] == '|') last = i;
        left[i] = last;
        books[i + 1] = books[i] + (s[i] == 'b');
    }
    int nearest = n;
    for (int i = n - 1; i >= 0; i--) {
        if (s[i] == '|') nearest = i;
        right[i] = nearest;
    }
    for (int j = 0; j < q; j++) {
        int first = right[l[j] - 1], end = left[r[j] - 1];
        answer[j] = first < end ? books[end] - books[first] : 0;
    }
    free(books);
    free(left);
    free(right);
}

static char shelf[60005];
static int from[60005], to[60005], result[60005];

int main(void) {
    int n, q;
    if (scanf("%d %d %60000s", &n, &q, shelf) != 3) return 0;
    for (int j = 0; j < q; j++) scanf("%d %d", &from[j], &to[j]);
    count_held(shelf, q, from, to, result);
    for (int j = 0; j < q; j++) printf("%d\n", result[j]);
    return 0;
}
