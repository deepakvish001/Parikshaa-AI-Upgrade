#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const int* sort_l;
static int by_left(const void* x, const void* y) {
    return sort_l[*(const int*)x] - sort_l[*(const int*)y];
}

/* a[0..n-1] are the visits of days 1..n; question k is (l[k], r[k]). Writes q answers. */
void gone_and_back(int n, const int* a, int q, const int* l, const int* r, int* answer) {
    int* nxt = (int*)calloc(n + 1, sizeof(int));
    int* last = (int*)calloc(35001, sizeof(int));
    int* tree = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(q * sizeof(int));
    for (int day = 1; day <= n; day++) {
        int e = a[day - 1];
        if (last[e]) nxt[last[e]] = day;
        last[e] = day;
    }
    for (int i = 0; i < q; i++) order[i] = i;
    sort_l = l;
    qsort(order, q, sizeof(int), by_left);
    int day = 1, added = 0;
    for (int i = 0; i < q; i++) {
        int k = order[i];
        for (; day < l[k]; day++) {
            if (nxt[day]) {
                added++;
                for (int x = nxt[day]; x <= n; x += x & -x) tree[x]++;
            }
        }
        int below = 0;
        for (int x = r[k]; x > 0; x -= x & -x) below += tree[x];
        answer[k] = added - below;
    }
    free(nxt);
    free(last);
    free(tree);
    free(order);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* l = (int*)malloc(q * sizeof(int));
    int* r = (int*)malloc(q * sizeof(int));
    int* answer = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &l[i], &r[i]);
    gone_and_back(n, a, q, l, r, answer);
    for (int i = 0; i < q; i++) printf("%d\n", answer[i]);
    free(a);
    free(l);
    free(r);
    free(answer);
    return 0;
}
