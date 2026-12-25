#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the best rate as *p / *q in lowest terms. */
void best_rate(int n, int L, const int* fare, const int* km, long long* p, long long* q) {
    long long top = 0, bottom = 1;
    for (int i = 0; i + L <= n; i++) {
        long long money = 0, road = 0;
        for (int j = i; j < n && j < i + 2 * L - 1; j++) {
            money += fare[j];
            road += km[j];
            if (j - i + 1 >= L && money * bottom > top * road) {
                top = money;
                bottom = road;
            }
        }
    }
    long long a = top, b = bottom;
    while (b != 0) {
        long long r = a % b;
        a = b;
        b = r;
    }
    *p = top / a;
    *q = bottom / a;
}

int main(void) {
    int n, L;
    if (scanf("%d %d", &n, &L) != 2) return 0;
    int* fare = (int*)malloc(n * sizeof(int));
    int* km = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) if (scanf("%d", &fare[i]) != 1) return 0;
    for (int i = 0; i < n; i++) if (scanf("%d", &km[i]) != 1) return 0;
    long long p, q;
    best_rate(n, L, fare, km, &p, &q);
    printf("%lld %lld\n", p, q);
    free(fare);
    free(km);
    return 0;
}
