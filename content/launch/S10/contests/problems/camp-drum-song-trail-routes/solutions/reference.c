#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 999983LL
typedef struct {
    int a[20][20];
} Table;
static Table tables[61][6];
static long long sizes[61][6];

static void times(Table* out, const Table* a, const Table* b, int n) {
    Table c;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) {
            long long s = 0;
            for (int x = 0; x < n; x++) s += (long long)a->a[i][x] * b->a[x][j];
            c.a[i][j] = (int)(s % MOD);
        }
    *out = c;
}
/* path i is of kind kind[i] from u[i] to v[i]. Write one count per length into answers. */
void count_routes(int n, int k, char (*words)[5], int K, int m, const char* kind, const int* u, const int* v, int q, const long long* lengths, int* answers) {
    const long long cap = 1000000000000000001LL;
    for (int i = 0; i < m; i++) tables[0][kind[i] - 'a'].a[u[i] - 1][v[i] - 1]++;
    for (int x = 0; x < k; x++) sizes[0][x] = 1;
    for (int t = 1; t <= K; t++)
        for (int x = 0; x < k; x++) {
            Table product = tables[t - 1][words[x][0] - 'a'];
            long long total = sizes[t - 1][words[x][0] - 'a'];
            for (int i = 1; words[x][i]; i++) {
                int y = words[x][i] - 'a';
                times(&product, &product, &tables[t - 1][y], n);
                total += sizes[t - 1][y];
                if (total > cap) total = cap;
            }
            tables[t][x] = product;
            sizes[t][x] = total;
        }
    for (int s = 0; s < q; s++) {
        long long left = lengths[s], ways[20] = {1};
        int todo_t[400], todo_x[400], top = 0;
        todo_t[0] = K;
        todo_x[0] = 0;
        top = 1;
        while (left > 0) {
            top--;
            int t = todo_t[top], x = todo_x[top];
            if (sizes[t][x] <= left) {
                long long after[20] = {0};
                for (int j = 0; j < n; j++) {
                    for (int i = 0; i < n; i++) after[j] += ways[i] * tables[t][x].a[i][j];
                    after[j] %= MOD;
                }
                memcpy(ways, after, sizeof after);
                left -= sizes[t][x];
            } else {
                for (int i = (int)strlen(words[x]) - 1; i >= 0; i--) {
                    todo_t[top] = t - 1;
                    todo_x[top] = words[x][i] - 'a';
                    top++;
                }
            }
        }
        answers[s] = (int)ways[n - 1];
    }
}

int main(void) {
    int n, k, K, q, m;
    char words[6][5];
    if (scanf("%d %d %d %d", &n, &k, &K, &q) != 4) return 0;
    for (int i = 0; i < k; i++) scanf("%4s", words[i]);
    scanf("%d", &m);
    char* kind = (char*)malloc(m + 1);
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf(" %c %d %d", &kind[i], &u[i], &v[i]);
    long long* lengths = (long long*)malloc(q * sizeof(long long));
    int* answers = (int*)calloc(q, sizeof(int));
    for (int i = 0; i < q; i++) scanf("%lld", &lengths[i]);
    count_routes(n, k, words, K, m, kind, u, v, q, lengths, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    return 0;
}
