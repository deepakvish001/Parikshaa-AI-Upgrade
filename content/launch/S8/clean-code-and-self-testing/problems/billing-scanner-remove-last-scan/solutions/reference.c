#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int code, price, at;
} Entry;

static int byCodeThenPlace(const void* a, const void* b) {
    const Entry* x = a;
    const Entry* y = b;
    if (x->code != y->code) return x->code < y->code ? -1 : 1;
    return x->at - y->at;
}

/* ops[i] is '+' or '-'; prices[i] is 0 for '-'. Writes amount, items and wrong removals into result. */
void bill_summary(int n, const char* ops, const int* codes, const int* prices, long long* result) {
    Entry* all = malloc(n * sizeof(Entry));
    int* stack = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) all[i] = (Entry){codes[i], prices[i], i};
    qsort(all, n, sizeof(Entry), byCodeThenPlace);
    long long amount = 0, items = 0, wrong = 0;
    int top = 0;
    for (int i = 0; i < n; i++) {
        if (i > 0 && all[i].code != all[i - 1].code) top = 0;
        if (ops[all[i].at] == '+') {
            stack[top++] = all[i].price;
            amount += all[i].price;
            items++;
        } else if (top == 0) {
            wrong++;
        } else {
            amount -= stack[--top];
            items--;
        }
    }
    result[0] = amount;
    result[1] = items;
    result[2] = wrong;
    free(all);
    free(stack);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char* ops = malloc(n);
    int* codes = malloc(n * sizeof(int));
    int* prices = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) {
        if (scanf(" %c %d", &ops[i], &codes[i]) != 2) return 0;
        if (ops[i] == '+' && scanf("%d", &prices[i]) != 1) return 0;
    }
    long long result[3];
    bill_summary(n, ops, codes, prices, result);
    printf("%lld %lld %lld\n", result[0], result[1], result[2]);
    free(ops);
    free(codes);
    free(prices);
    return 0;
}
