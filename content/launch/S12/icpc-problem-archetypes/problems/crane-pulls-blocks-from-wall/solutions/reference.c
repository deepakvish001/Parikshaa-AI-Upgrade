#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int h, id;
    long long l;
} Item;

static int by_place(const void* a, const void* b) {
    const Item* x = (const Item*)a;
    const Item* y = (const Item*)b;
    if (x->h != y->h) return x->h - y->h;
    return (x->l > y->l) - (x->l < y->l);
}

static int first_over(const long long* v, int a, int z, long long x) {
    while (a < z) {
        int m = (a + z) / 2;
        if (v[m] > x) z = m;
        else a = m + 1;
    }
    return a;
}
void pull_blocks(int n, const int* level, const long long* left, const long long* right, int q, const int* orders, int* answers) {
    Item* sorted = (Item*)malloc(n * sizeof(Item));
    for (int i = 0; i < n; i++) {
        sorted[i].h = level[i];
        sorted[i].l = left[i];
        sorted[i].id = i;
    }
    qsort(sorted, n, sizeof(Item), by_place);
    int* order = (int*)malloc(n * sizeof(int));
    long long* lefts = (long long*)malloc(n * sizeof(long long));
    long long* rights = (long long*)malloc(n * sizeof(long long));
    for (int k = 0; k < n; k++) {
        order[k] = sorted[k].id;
        lefts[k] = left[order[k]];
        rights[k] = right[order[k]];
    }
    int* start = (int*)calloc(n + 3, sizeof(int));
    for (int i = 0; i < n; i++) start[level[i] + 1]++;
    for (int h = 1; h < n + 3; h++) start[h] += start[h - 1];
    int* low = (int*)calloc(n, sizeof(int));
    int* high = (int*)malloc(n * sizeof(int));
    int* from = (int*)malloc(n * sizeof(int));
    int* to = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        int h = level[i];
        high[i] = -1;
        if (h > 1) {
            low[i] = first_over(rights, start[h - 1], start[h], left[i]);
            high[i] = first_over(lefts, start[h - 1], start[h], right[i] - 1) - 1;
        }
        from[i] = first_over(rights, start[h + 1], start[h + 2], left[i]);
        to[i] = first_over(lefts, start[h + 1], start[h + 2], right[i] - 1);
    }
    char* gone = (char*)calloc(n, 1);
    int* stack = (int*)malloc((n + 1) * sizeof(int));
    for (int t = 0; t < q; t++) {
        int b = orders[t];
        int total = -1;
        if (!gone[b - 1]) {
            gone[b - 1] = 1;
            int top = 0;
            stack[top++] = b - 1;
            total = 0;
            while (top > 0) {
                int x = stack[--top];
                for (int k = from[x]; k < to[x]; k++) {
                    int i = order[k];
                    if (gone[i]) continue;
                    int a = low[i], z = high[i];
                    while (a <= z && gone[order[a]]) a++;
                    while (a <= z && gone[order[z]]) z--;
                    low[i] = a;
                    high[i] = z;
                    long long middle = left[i] + right[i];
                    int fall = a > z;
                    if (!fall) {
                        long long first = lefts[a] > left[i] ? lefts[a] : left[i];
                        long long end = rights[z] < right[i] ? rights[z] : right[i];
                        fall = middle < 2 * first || middle > 2 * end;
                    }
                    if (fall) {
                        gone[i] = 1;
                        stack[top++] = i;
                        total++;
                    }
                }
            }
        }
        answers[t] = total;
    }
    free(sorted);
    free(order);
    free(lefts);
    free(rights);
    free(start);
    free(low);
    free(high);
    free(from);
    free(to);
    free(gone);
    free(stack);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* level = (int*)malloc(n * sizeof(int));
    long long* left = (long long*)malloc(n * sizeof(long long));
    long long* right = (long long*)malloc(n * sizeof(long long));
    int* orders = (int*)malloc(q * sizeof(int));
    int* answers = (int*)calloc(q, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %lld %lld", &level[i], &left[i], &right[i]);
    for (int i = 0; i < q; i++) scanf("%d", &orders[i]);
    pull_blocks(n, level, left, right, q, orders, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    free(level);
    free(left);
    free(right);
    free(orders);
    free(answers);
    return 0;
}
