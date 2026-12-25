#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the most whole litres whose weighted average fat is at least t. */
long long most_milk(int t, const int* litres, const int* fat, int n) {
    long long by_fat[101] = {0};
    for (int i = 0; i < n; i++) by_fat[fat[i]] += litres[i];
    long long spare = 0, total = 0;
    for (int f = 100; f >= 0; f--) {
        long long change = by_fat[f] * (f - t);
        if (spare + change >= 0) {
            spare += change;
            total += by_fat[f];
        } else {
            total += spare / (t - f);
            break;
        }
    }
    return total;
}

int main(void) {
    int n, t;
    if (scanf("%d %d", &n, &t) != 2) return 0;
    int* litres = (int*)malloc(n * sizeof(int));
    int* fat = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &litres[i], &fat[i]);
    printf("%lld\n", most_milk(t, litres, fat, n));
    free(litres);
    free(fat);
    return 0;
}
