#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_start(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}

/* queries[i] is {low, high, c, k}. Write one answer per query into answers. */
void kth_tickets(int q, const long long queries[][4], long long* answers) {
    for (int i = 0; i < q; i++) {
        long long low = queries[i][0], high = queries[i][1], c = queries[i][2], k = queries[i][3];
        long long blocks[130][2];
        int count = 0;
        for (long long at = low; at <= high;) {
            long long size = at ? (at & -at) : (1LL << 60);
            while (at + size - 1 > high) size /= 2;
            blocks[count][0] = (at ^ c) & ~(size - 1);
            blocks[count++][1] = size;
            at += size;
        }
        qsort(blocks, count, sizeof(blocks[0]), by_start);
        for (int j = 0; j < count; j++) {
            if (k <= blocks[j][1]) {
                answers[i] = blocks[j][0] + k - 1;
                break;
            }
            k -= blocks[j][1];
        }
    }
}

int main(void) {
    static long long queries[8000][4], answers[8000];
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int i = 0; i < q; i++)
        for (int j = 0; j < 4; j++) scanf("%lld", &queries[i][j]);
    kth_tickets(q, (const long long(*)[4])queries, answers);
    for (int i = 0; i < q; i++) printf("%lld\n", answers[i]);
    return 0;
}
