#include <stdio.h>
#include <stdlib.h>

/* sums holds the total of every subset seen so far; each invoice doubles the list. */
int main(void) {
    int n;
    long long t;
    if (scanf("%d %lld", &n, &t) != 2) return 0;
    long long a[20];
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long long *sums = malloc(sizeof(long long) << n);
    int size = 1;
    sums[0] = 0;
    for (int j = 0; j < n; j++) {
        for (int i = 0; i < size; i++) sums[size + i] = sums[i] + a[j];
        size *= 2;
    }
    int found = 0;
    for (int i = 0; i < size; i++)
        if (sums[i] == t) {
            found = 1;
            break;
        }
    puts(found ? "YES" : "NO");
    free(sums);
    return 0;
}
