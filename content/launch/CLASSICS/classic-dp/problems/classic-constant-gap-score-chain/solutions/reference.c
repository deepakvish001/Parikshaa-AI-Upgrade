#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long value; int at; } Item;

static int by_value(const void* p, const void* q) {
    const Item* a = (const Item*)p;
    const Item* b = (const Item*)q;
    if (a->value != b->value) return a->value < b->value ? -1 : 1;
    return a->at - b->at;
}

/* Return the largest number of picked matches. */
int longest_chain(int n, const int* scores, int d) {
    Item* items = (Item*)malloc(n * sizeof(Item));
    for (int i = 0; i < n; i++) {
        items[i].value = scores[i];
        items[i].at = i;
    }
    qsort(items, n, sizeof(Item), by_value);
    int* slot = (int*)malloc(n * sizeof(int));
    int* length = (int*)calloc(n, sizeof(int));
    int groups = 0;
    for (int i = 0; i < n; i++) {
        if (i == 0 || items[i].value != items[i - 1].value) items[groups++].value = items[i].value;
        slot[items[i].at] = groups - 1;
    }
    int best = 0;
    for (int i = 0; i < n; i++) {
        long long want = (long long)scores[i] - d;
        int lo = 0, hi = groups;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (items[mid].value < want) lo = mid + 1;
            else hi = mid;
        }
        int now = (lo < groups && items[lo].value == want) ? length[lo] + 1 : 1;
        length[slot[i]] = now;
        if (now > best) best = now;
    }
    free(items);
    free(slot);
    free(length);
    return best;
}

int main(void) {
    int n, d;
    if (scanf("%d %d", &n, &d) != 2) return 0;
    int* scores = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &scores[i]);
    printf("%d\n", longest_chain(n, scores, d));
    free(scores);
    return 0;
}
