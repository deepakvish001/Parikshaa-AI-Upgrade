#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write the chosen beds into beds[] and return how many there are. */
int draw_beds(int m, int n, int r, const int* tokens, long long* beds) {
    int group = 0;
    long long whole = 1;
    while (whole < n) {
        whole *= m;
        group++;
    }
    long long limit = whole - whole % n;
    int chosen = 0;
    for (int first = 0; first + group <= r; first += group) {
        long long value = 0;
        for (int i = first; i < first + group; i++) value = value * m + tokens[i] - 1;
        if (value < limit) beds[chosen++] = value % n + 1;
    }
    return chosen;
}

int main(void) {
    int m, n, r;
    if (scanf("%d %d %d", &m, &n, &r) != 3) return 0;
    int* tokens = (int*)malloc(r * sizeof(int));
    for (int i = 0; i < r; i++) scanf("%d", &tokens[i]);
    long long* beds = (long long*)malloc(r * sizeof(long long));
    int chosen = draw_beds(m, n, r, tokens, beds);
    printf("%d\n", chosen);
    for (int i = 0; i < chosen; i++) printf("%lld%c", beds[i], i + 1 < chosen ? ' ' : '\n');
    return 0;
}
