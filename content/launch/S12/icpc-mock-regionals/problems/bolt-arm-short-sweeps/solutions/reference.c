#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the fewest sweeps of length at most L that give plate i exactly a[i] bolts. */
long long fewest_sweeps(int n, const long long* a, int L) {
    int* from = (int*)malloc(n * sizeof(int));
    long long* many = (long long*)malloc(n * sizeof(long long));
    int head = 0, tail = 0;
    long long active = 0, total = 0;
    for (int i = 0; i < n; i++) {
        while (head < tail && from[head] <= i - L) active -= many[head++];
        while (active > a[i]) {
            long long cut = active - a[i] < many[head] ? active - a[i] : many[head];
            many[head] -= cut;
            active -= cut;
            if (many[head] == 0) head++;
        }
        if (a[i] > active) {
            from[tail] = i;
            many[tail++] = a[i] - active;
            total += a[i] - active;
            active = a[i];
        }
    }
    free(from);
    free(many);
    return total;
}

int main(void) {
    int n, L;
    if (scanf("%d %d", &n, &L) != 2) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", fewest_sweeps(n, a, L));
    free(a);
    return 0;
}
