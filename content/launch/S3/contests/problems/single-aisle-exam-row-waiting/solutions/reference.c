#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* t[0] belongs to the student next to the way out. */
long long total_waiting(int n, const int* t) {
    int latest = 0;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        if (t[i] > latest) latest = t[i];
        total += latest - t[i];
    }
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* t = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++)
        if (scanf("%d", &t[i]) != 1) return 0;
    printf("%lld\n", total_waiting(n, t));
    free(t);
    return 0;
}
