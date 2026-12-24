#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long slide(int* q, int* head, int* tail, const long long* v, int i, int width) {
    while (*tail > *head && v[q[*tail - 1]] >= v[i - 1]) (*tail)--;
    q[(*tail)++] = i - 1;
    if (q[*head] < i - width) (*head)++;
    return v[q[*head]];
}

long long cheapest_drive(int n, const int* fee, int k, int m) {
    long long big = 1000000000000LL;
    long long* spare = (long long*)malloc((n + 1) * sizeof(long long));
    long long* used = (long long*)malloc((n + 1) * sizeof(long long));
    for (int i = 0; i <= n; i++) spare[i] = used[i] = big;
    spare[0] = 0;
    int* near = (int*)malloc(n * sizeof(int));
    int* late = (int*)malloc(n * sizeof(int));
    int* wide = (int*)malloc(n * sizeof(int));
    int h1 = 0, t1 = 0, h2 = 0, t2 = 0, h3 = 0, t3 = 0;
    for (int i = 1; i <= n; i++) {
        long long a = slide(near, &h1, &t1, spare, i, k);
        long long b = slide(late, &h2, &t2, used, i, k);
        long long c = slide(wide, &h3, &t3, spare, i, m);
        if (fee[i - 1] >= 0) {
            spare[i] = a + fee[i - 1] < big ? a + fee[i - 1] : big;
            long long from = b < c ? b : c;
            used[i] = from + fee[i - 1] < big ? from + fee[i - 1] : big;
        }
    }
    long long result = spare[n] < used[n] ? spare[n] : used[n];
    free(spare);
    free(used);
    free(near);
    free(late);
    free(wide);
    return result >= big ? -1 : result;
}

int main(void) {
    int n, k, m;
    if (scanf("%d %d %d", &n, &k, &m) != 3) return 0;
    int* fee = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &fee[i]);
    printf("%lld\n", cheapest_drive(n, fee, k, m));
    free(fee);
    return 0;
}
