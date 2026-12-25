#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_station(const void* x, const void* y) { return *(const int*)x - *(const int*)y; }
typedef struct { long long key; int at; } Ask;
static int by_key(const void* x, const void* y) { long long a = ((const Ask*)x)->key, b = ((const Ask*)y)->key; return (a > b) - (a < b); }
/* Train i + 1 has size[i] stations in halts[i]. Writes the answers of the q questions. */
void shared_halts(int m, int** halts, const int* size, int q, const int* x, const int* y, int* answers) {
    Ask* asks = (Ask*)malloc(q * sizeof(Ask));
    for (int i = 0; i < m; i++) qsort(halts[i], size[i], sizeof(int), by_station);
    for (int j = 0; j < q; j++) {
        int a = x[j] < y[j] ? x[j] : y[j], b = x[j] < y[j] ? y[j] : x[j];
        asks[j].key = a * 100000LL + b;
        asks[j].at = j;
    }
    qsort(asks, q, sizeof(Ask), by_key);
    int shared = 0;
    for (int j = 0; j < q; j++) {
        if (j == 0 || asks[j].key != asks[j - 1].key) {
            int a = (int)(asks[j].key / 100000) - 1, b = (int)(asks[j].key % 100000) - 1;
            if (size[a] > size[b]) { int t = a; a = b; b = t; }
            shared = 0;
            for (int t = 0; t < size[a]; t++)
                if (bsearch(&halts[a][t], halts[b], size[b], sizeof(int), by_station)) shared++;
        }
        answers[asks[j].at] = shared;
    }
    free(asks);
}

int main(void) {
    int m, q;
    if (scanf("%d %d", &m, &q) != 2) return 0;
    int** halts = (int**)malloc(m * sizeof(int*));
    int* size = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) {
        scanf("%d", &size[i]);
        halts[i] = (int*)malloc(size[i] * sizeof(int));
        for (int t = 0; t < size[i]; t++) scanf("%d", &halts[i][t]);
    }
    int* x = (int*)malloc(q * sizeof(int));
    int* y = (int*)malloc(q * sizeof(int));
    int* answers = (int*)malloc(q * sizeof(int));
    for (int j = 0; j < q; j++) scanf("%d %d", &x[j], &y[j]);
    shared_halts(m, halts, size, q, x, y, answers);
    for (int j = 0; j < q; j++) printf("%d\n", answers[j]);
    for (int i = 0; i < m; i++) free(halts[i]);
    free(halts); free(size); free(x); free(y); free(answers);
    return 0;
}
