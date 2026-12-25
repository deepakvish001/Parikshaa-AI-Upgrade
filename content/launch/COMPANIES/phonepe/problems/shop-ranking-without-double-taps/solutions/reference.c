#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int payer, shop, amount, time, at, ok; } Pay;
typedef struct { int shop, people; long long total; } Row;
static int by_key(const void* x, const void* y) {
    const Pay* a = (const Pay*)x;
    const Pay* b = (const Pay*)y;
    if (a->shop != b->shop) return a->shop - b->shop;
    if (a->payer != b->payer) return a->payer - b->payer;
    if (a->amount != b->amount) return a->amount - b->amount;
    return a->at - b->at;
}
static int by_rank(const void* x, const void* y) {
    const Row* a = (const Row*)x;
    const Row* b = (const Row*)y;
    if (a->total != b->total) return a->total < b->total ? 1 : -1;
    if (a->people != b->people) return b->people - a->people;
    return a->shop - b->shop;
}
/* Writes the ranked shops into the three output arrays and returns how many (at most k). */
int shop_ranking(int n, int k, int w, const int* time, const int* payer, const int* shop, const int* amount,
                 int* out_shop, long long* out_total, int* out_people) {
    Pay* pay = (Pay*)malloc(n * sizeof(Pay));
    Row* row = (Row*)malloc(n * sizeof(Row));
    for (int i = 0; i < n; i++) {
        pay[i].payer = payer[i];
        pay[i].shop = shop[i];
        pay[i].amount = amount[i];
        pay[i].time = time[i];
        pay[i].at = i;
    }
    qsort(pay, n, sizeof(Pay), by_key);
    int rows = 0, last = 0, person = 0;
    for (int i = 0; i < n; i++) {
        int new_shop = i == 0 || pay[i].shop != pay[i - 1].shop;
        int new_person = new_shop || pay[i].payer != pay[i - 1].payer;
        int new_key = new_person || pay[i].amount != pay[i - 1].amount;
        if (new_shop) {
            row[rows].shop = pay[i].shop;
            row[rows].people = 0;
            row[rows].total = 0;
            rows++;
        }
        if (new_person) person = 0;
        if (new_key || pay[i].time - last > w) {
            last = pay[i].time;
            row[rows - 1].total += pay[i].amount;
            if (!person) row[rows - 1].people++;
            person = 1;
        }
    }
    qsort(row, rows, sizeof(Row), by_rank);
    int take = rows < k ? rows : k;
    for (int i = 0; i < take; i++) {
        out_shop[i] = row[i].shop;
        out_total[i] = row[i].total;
        out_people[i] = row[i].people;
    }
    free(pay);
    free(row);
    return take;
}

int main(void) {
    int n, k, w;
    if (scanf("%d %d %d", &n, &k, &w) != 3) return 0;
    int* a = (int*)malloc(6 * n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d %d", &a[i], &a[n + i], &a[2 * n + i], &a[3 * n + i]);
    long long* total = (long long*)malloc(n * sizeof(long long));
    int count = shop_ranking(n, k, w, a, a + n, a + 2 * n, a + 3 * n, a + 4 * n, total, a + 5 * n);
    for (int i = 0; i < count; i++) printf("%d %lld %d\n", a[4 * n + i], total[i], a[5 * n + i]);
    free(total);
    free(a);
    return 0;
}
