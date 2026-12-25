#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SLOTS (1 << 21)
typedef struct {
    unsigned long long key[SLOTS];
    long long value[SLOTS];
} Table;
static Table totals, exacts;

/* the stored value of (bag, k), made as 0 when absent; *fresh tells whether it was made */
static long long* slot(Table* t, int bag, long long k, int* fresh) {
    unsigned long long key = ((unsigned long long)(bag + 1) << 46) | (unsigned long long)k;
    unsigned int at = (unsigned int)((key * 0x9E3779B97F4A7C15ULL) >> 43);
    while (t->key[at] && t->key[at] != key) at = (at + 1) & (SLOTS - 1);
    if (fresh) *fresh = !t->key[at];
    t->key[at] = key;
    return &t->value[at];
}

/* parent, title and copies are for sections 1..n. Write the score of section i into answer[i - 1]. */
void section_scores(int n, const int* parent, const int* title, const int* copies, int* answer) {
    int limit = n * 20 + 5;
    int* name = (int*)malloc(limit * sizeof(int));
    int* link = (int*)malloc(limit * sizeof(int));
    int* id = (int*)malloc((n + 1) * sizeof(int));
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* size = (int*)calloc(n + 1, sizeof(int));
    int* score = (int*)calloc(n + 1, sizeof(int));
    int* above = (int*)calloc(n + 1, sizeof(int));
    int used = 1;
    for (int v = 0; v <= n; v++) id[v] = v;
#define ADD(v, t, c) \
    do { \
        int t_ = (t), fresh_; \
        long long c_ = (c); \
        long long* held_ = slot(&totals, id[v], t_, &fresh_); \
        long long old_ = *held_, now_ = old_ + c_; \
        *held_ = now_; \
        if (fresh_) { \
            name[used] = t_; \
            link[used] = head[v]; \
            head[v] = used++; \
            size[v]++; \
        } \
        if (old_ > score[v]) (*slot(&exacts, id[v], old_, NULL))--; \
        if (now_ > score[v]) { \
            (*slot(&exacts, id[v], now_, NULL))++; \
            if (old_ <= score[v]) above[v]++; \
        } \
        while (above[v] > score[v]) { \
            score[v]++; \
            above[v] -= (int)*slot(&exacts, id[v], score[v], NULL); \
        } \
    } while (0)
    for (int v = n; v >= 1; v--) {
        ADD(v, title[v], copies[v]);
        answer[v - 1] = score[v];
        if (v == 1) break;
        int p = parent[v];
        if (size[v] > size[p]) {
            int x;
            x = id[v]; id[v] = id[p]; id[p] = x;
            x = head[v]; head[v] = head[p]; head[p] = x;
            x = size[v]; size[v] = size[p]; size[p] = x;
            x = score[v]; score[v] = score[p]; score[p] = x;
            x = above[v]; above[v] = above[p]; above[p] = x;
        }
        for (int e = head[v]; e; e = link[e]) {
            long long c = *slot(&totals, id[v], name[e], NULL);
            ADD(p, name[e], c);
        }
    }
    free(name); free(link); free(id); free(head); free(size); free(score); free(above);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* title = (int*)calloc(n + 1, sizeof(int));
    int* copies = (int*)calloc(n + 1, sizeof(int));
    int* answer = (int*)calloc(n, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &title[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &copies[i]);
    section_scores(n, parent, title, copies, answer);
    for (int i = 0; i < n; i++) printf("%d ", answer[i]);
    printf("\n");
    return 0;
}
