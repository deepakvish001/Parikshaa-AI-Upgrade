#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i] is the load of day i + 1; question j covers days ls[j]..rs[j] with floor fs[j]. */
void demand_bills(int n, const int* a, int q, const int* ls, const int* rs, const int* fs, long long* answer) {
    int* head = malloc((n + 1) * sizeof(int));
    int* link = malloc(q * sizeof(int));
    int* day = malloc(n * sizeof(int));
    int* load = malloc(n * sizeof(int));
    long long* run = malloc(n * sizeof(long long));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int j = 0; j < q; j++) {
        link[j] = head[ls[j]];
        head[ls[j]] = j;
    }
    int size = 0;
    for (int l = n; l >= 1; l--) {
        int x = a[l - 1];
        while (size > 0 && load[size - 1] <= x) size--;
        int end = size > 0 ? day[size - 1] : n + 1;
        run[size] = (size > 0 ? run[size - 1] : 0) + (long long)x * (end - l);
        day[size] = l;
        load[size] = x;
        size++;
        for (int j = head[l]; j >= 0; j = link[j]) {
            int r = rs[j], f = fs[j];
            int lo = 0, hi = size - 1;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (day[mid] <= r) hi = mid; else lo = mid + 1;
            }
            int k = lo;
            lo = 0;
            hi = size;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (load[mid] > f) lo = mid + 1; else hi = mid;
            }
            int up = lo - 1;
            if (up < 0 || day[up] > r) answer[j] = (long long)f * (r - l + 1);
            else answer[j] = (long long)f * (day[up] - l) + run[up] - run[k] + (long long)load[k] * (r - day[k] + 1);
        }
    }
    free(head); free(link); free(day); free(load); free(run);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* a = malloc(n * sizeof(int));
    int* ls = malloc(q * sizeof(int));
    int* rs = malloc(q * sizeof(int));
    int* fs = malloc(q * sizeof(int));
    long long* answer = malloc(q * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < q; i++) scanf("%d %d %d", &ls[i], &rs[i], &fs[i]);
    demand_bills(n, a, q, ls, rs, fs, answer);
    for (int i = 0; i < q; i++) printf("%lld\n", answer[i]);
    return 0;
}
