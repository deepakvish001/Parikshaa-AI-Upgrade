#include <stdio.h>
#include <stdlib.h>

/* The row left of the current lump never has two equal neighbours, so the leftmost equal pair is
   always "the newest lump and the one just before it". A stack keeps that left part.
   Returns the number of lumps; st[0..size) holds them. */
int knead_all(const long long *w, int n, long long *st) {
    int size = 0;
    for (int i = 0; i < n; i++) {
        st[size++] = w[i];
        while (size >= 2 && st[size - 1] == st[size - 2]) {
            long long top = st[--size];
            st[size - 1] = top * 2;
        }
    }
    return size;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *w = malloc(sizeof(long long) * n);
    long long *st = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &w[i]);
    int size = knead_all(w, n, st);
    printf("%d\n", size);
    for (int i = 0; i < size; i++) printf(i ? " %lld" : "%lld", st[i]);
    printf("\n");
    free(w);
    free(st);
    return 0;
}
