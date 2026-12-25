#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int song_at(int n, const int* d, long long t) {
    long long total = 0;
    for (int i = 0; i < n; i++) total += d[i];
    long long r = (t - 1) % total;
    int i = 0;
    while (r >= d[i]) {
        r -= d[i];
        i++;
    }
    return i + 1;
}

int main(void) {
    int n;
    long long t;
    if (scanf("%d %lld", &n, &t) != 2) return 0;
    int* d = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    printf("%d\n", song_at(n, d, t));
    free(d);
    return 0;
}
