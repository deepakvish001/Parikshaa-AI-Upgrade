#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long* a;
    int len, cap;
} Heap;

static void push(Heap* h, long long x) {
    if (h->len == h->cap) {
        h->cap = h->cap ? 2 * h->cap : 4;
        h->a = (long long*)realloc(h->a, h->cap * sizeof(long long));
    }
    int i = h->len++;
    while (i > 0 && h->a[(i - 1) / 2] > x) {
        h->a[i] = h->a[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h->a[i] = x;
}

static long long pop(Heap* h) {
    long long top = h->a[0], x = h->a[--h->len];
    int i = 0;
    while (2 * i + 1 < h->len) {
        int c = 2 * i + 1;
        if (c + 1 < h->len && h->a[c + 1] < h->a[c]) c++;
        if (h->a[c] >= x) break;
        h->a[i] = h->a[c];
        i = c;
    }
    h->a[i] = x;
    return top;
}

/* Takes `much` slope from the outer end of the function; returns the place of the last cut. */
static int cut(Heap* h, int* amount, int much, int place) {
    while (much > 0) {
        long long code = h->a[0];
        int i = (int)(code & 65535);
        int part = much < amount[i] ? much : amount[i];
        if (part > 0) {
            amount[i] -= part;
            much -= part;
            place = (int)(code >> 16);
        }
        if (amount[i] == 0) pop(h);
    }
    return place;
}

/* Writes the n temperatures with the smallest total loss into plan. */
void heat_plan(int n, const int* best, const int* weight, const int* change, int* plan) {
    int* amount = (int*)malloc(n * sizeof(int));
    int* least = (int*)malloc(n * sizeof(int));
    int* most = (int*)malloc(n * sizeof(int));
    Heap cold = {0}, hot = {0};
    int left = 0, right = 0;
    for (int i = 0; i < n; i++) {
        amount[i] = 2 * weight[i];
        push(&cold, best[i] * 65536LL + i);
        push(&hot, -best[i] * 65536LL + i);
        int limit = i + 1 < n ? change[i] : 0;
        left -= weight[i];
        right += weight[i];
        least[i] = cut(&cold, amount, -limit - left, 1);
        most[i] = -cut(&hot, amount, right - limit, -1000000);
        if (left < -limit) left = -limit;
        if (right > limit) right = limit;
    }
    int x = least[n - 1];
    for (int i = n - 1; i >= 0; i--) {
        if (x < least[i]) x = least[i];
        if (x > most[i]) x = most[i];
        plan[i] = x;
    }
    free(amount);
    free(least);
    free(most);
    free(cold.a);
    free(hot.a);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* best = (int*)malloc(n * sizeof(int));
    int* weight = (int*)malloc(n * sizeof(int));
    int* change = (int*)malloc(n * sizeof(int));
    int* plan = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &best[i]);
    for (int i = 0; i < n; i++) scanf("%d", &weight[i]);
    for (int i = 0; i + 1 < n; i++) scanf("%d", &change[i]);
    heat_plan(n, best, weight, change, plan);
    long long loss = 0;
    for (int i = 0; i < n; i++) {
        loss += (long long)abs(plan[i] - best[i]) * weight[i];
        if (i + 1 < n) loss += (long long)abs(plan[i + 1] - plan[i]) * change[i];
    }
    printf("%lld\n", loss);
    for (int i = 0; i < n; i++) printf("%d%c", plan[i], i + 1 < n ? ' ' : '\n');
    free(best);
    free(weight);
    free(change);
    free(plan);
    return 0;
}
