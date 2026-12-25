#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

static int place(const long long* values, int m, long long v) {
    int lo = 0, hi = m;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (values[mid] < v) lo = mid + 1;
        else hi = mid;
    }
    return lo + 1;
}

static int below(const int* tree, int i) {
    int found = 0;
    for (; i > 0; i &= i - 1) found += tree[i];
    return found;
}

/* card holds n numbers. Write the final row and return the number of picks. */
long long settle_cards(int n, const long long* card, long long* row) {
    long long* head = (long long*)malloc(sizeof(long long) * n);
    long long* values = (long long*)malloc(sizeof(long long) * 2 * n);
    long long s = 0, picks = 0, before = 0;
    int k = n - 1, m = 0;
    for (int i = 0; i < k; i++) {
        s += card[i];
        head[i] = s;
        values[2 * i] = s;
        values[2 * i + 1] = -s;
    }
    long long whole = s + card[n - 1];
    qsort(values, 2 * k, sizeof(long long), by_value);
    for (int i = 0; i < 2 * k; i++)
        if (m == 0 || values[m - 1] != values[i]) values[m++] = values[i];
    int* tree = (int*)calloc(m + 1, sizeof(int));
    for (int seen = 0; seen < k; seen++) {
        long long p = head[seen];
        int at = place(values, m, p);
        int bigger = seen - below(tree, at);
        int cancel = below(tree, place(values, m, -p) - 1);
        picks += (long long)bigger + cancel + (p < 0);
        for (int i = at; i <= m; i += i & -i) tree[i]++;
    }
    for (int i = 0; i < k; i++) head[i] = llabs(head[i]);
    qsort(head, k, sizeof(long long), by_value);
    for (int i = 0; i < k; i++) {
        row[i] = head[i] - before;
        before = head[i];
    }
    row[n - 1] = whole - before;
    free(head);
    free(values);
    free(tree);
    return picks;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* card = (long long*)malloc(sizeof(long long) * n);
    long long* row = (long long*)malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &card[i]);
    printf("%lld\n", settle_cards(n, card, row));
    for (int i = 0; i < n; i++) printf("%lld%c", row[i], i + 1 < n ? ' ' : '\n');
    free(card);
    free(row);
    return 0;
}
