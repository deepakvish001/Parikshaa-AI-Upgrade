#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Fills pile with the bundle sizes from bottom to top and returns how many there are. */
int final_pile(int n, long long c, const int* p, long long* pile) {
    int size = 0;
    for (int i = 0; i < n; i++) {
        long long top = p[i];
        while (size > 0 && pile[size - 1] <= top && pile[size - 1] + top <= c) {
            top += pile[--size];
        }
        pile[size++] = top;
    }
    return size;
}

int main(void) {
    int n;
    long long c;
    if (scanf("%d %lld", &n, &c) != 2) return 0;
    int* p = (int*)malloc(n * sizeof(int));
    long long* pile = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    int size = final_pile(n, c, p, pile);
    printf("%d\n", size);
    for (int i = 0; i < size; i++) printf("%s%lld", i ? " " : "", pile[i]);
    printf("\n");
    free(p);
    free(pile);
    return 0;
}
