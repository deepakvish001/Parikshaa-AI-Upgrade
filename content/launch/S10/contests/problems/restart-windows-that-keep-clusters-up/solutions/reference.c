#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* cluster i has size s[i] and must keep h[i] up. Return the number of windows, or -1. */
long long restart_windows(long long k, int c, const int* s, const int* h) {
    long long total = 0, need = 0;
    for (int i = 0; i < c; i++) {
        long long room = s[i] - h[i];
        if (room == 0) return -1;
        total += s[i];
        long long one = (s[i] + room - 1) / room;
        if (one > need) need = one;
    }
    long long all = (total + k - 1) / k;
    return all > need ? all : need;
}

int main(void) {
    int c;
    long long k;
    if (scanf("%d %lld", &c, &k) != 2) return 0;
    int* s = (int*)malloc(c * sizeof(int));
    int* h = (int*)malloc(c * sizeof(int));
    for (int i = 0; i < c; i++) scanf("%d %d", &s[i], &h[i]);
    printf("%lld\n", restart_windows(k, c, s, h));
    free(s);
    free(h);
    return 0;
}
