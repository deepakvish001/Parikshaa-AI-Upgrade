#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int times[40005], at_least[40005], score;

typedef struct {
    long long key;
    int k;
} Item;

static int by_key(const void* a, const void* b) {
    long long x = ((const Item*)a)->key, y = ((const Item*)b)->key;
    return x < y ? -1 : x > y;
}

static void add(int design) {
    int t = ++times[design];
    at_least[t]++;
    if (t == score + 1 && at_least[t] >= t) score = t;
}

static void drop(int design) {
    int t = times[design]--;
    at_least[t]--;
    if (t == score && at_least[t] < t) score--;
}

/* c[1..n] are the designs, question k is (l[k], r[k]). Write one score a question. */
void steady_scores(int n, const int* c, int q, const int* l, const int* r, int* answer) {
    static Item by[40005];
    int block = (int)(n / sqrt((double)q));
    if (block < 1) block = 1;
    for (int k = 0; k < q; k++) {
        long long b = l[k] / block;
        by[k].key = b * 100000 + ((b & 1) ? n - r[k] : r[k]);
        by[k].k = k;
    }
    qsort(by, q, sizeof(Item), by_key);
    int left = 1, right = 0;
    for (int i = 0; i < q; i++) {
        int k = by[i].k;
        while (left > l[k]) add(c[--left]);
        while (right < r[k]) add(c[++right]);
        while (left < l[k]) drop(c[left++]);
        while (right > r[k]) drop(c[right--]);
        answer[k] = score;
    }
}

int main(void) {
    static int c[40005], l[40005], r[40005], answer[40005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 1; i <= n; i++) scanf("%d", &c[i]);
    for (int k = 0; k < q; k++) scanf("%d %d", &l[k], &r[k]);
    steady_scores(n, c, q, l, r, answer);
    for (int k = 0; k < q; k++) printf("%d\n", answer[k]);
    return 0;
}
