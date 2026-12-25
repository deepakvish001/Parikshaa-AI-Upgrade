#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int value;
    int label;
} Book;

static int by_label(const void* a, const void* b) {
    const Book* x = a;
    const Book* y = b;
    if (x->label != y->label) return x->label < y->label ? -1 : 1;
    return (x->value < y->value) - (x->value > y->value);
}

static int by_value(const void* a, const void* b) {
    const Book* x = a;
    const Book* y = b;
    return (x->value < y->value) - (x->value > y->value);
}

long long best_total(int n, const int* values, const int* labels, int m, int c) {
    Book* books = malloc(n * sizeof(Book));
    for (int i = 0; i < n; i++) {
        books[i].value = values[i];
        books[i].label = labels[i];
    }
    qsort(books, n, sizeof(Book), by_label);
    int kept = 0, run = 0, last = 0;
    for (int i = 0; i < n; i++) {
        run = (i > 0 && books[i].label == last) ? run + 1 : 1;
        last = books[i].label;
        if (run <= c) books[kept++] = books[i];
    }
    qsort(books, kept, sizeof(Book), by_value);
    long long total = 0;
    for (int i = 0; i < kept && i < m; i++) total += books[i].value;
    free(books);
    return total;
}

int main(void) {
    int n, m, c;
    if (scanf("%d %d %d", &n, &m, &c) != 3) return 0;
    int* values = malloc(n * sizeof(int));
    int* labels = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &values[i]);
    for (int i = 0; i < n; i++) scanf("%d", &labels[i]);
    printf("%lld\n", best_total(n, values, labels, m, c));
    free(values);
    free(labels);
    return 0;
}
