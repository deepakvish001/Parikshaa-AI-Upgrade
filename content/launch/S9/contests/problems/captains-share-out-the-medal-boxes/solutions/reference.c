#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i] is the number of medals of box i + 1. Returns the box (0 if none) and writes the medals left. */
int winning_move(int n, const int* a, int* medals) {
    int top = 1000000;
    int* low = (int*)calloc(top + 1, sizeof(int));
    for (int q = 2; q <= top; q++)
        if (!low[q])
            for (int m = q; m <= top; m += q)
                if (!low[m]) low[m] = q;
    int s = 0, box = 0;
    *medals = 0;
    for (int i = 0; i < n; i++) {
        int x = a[i];
        while (x > 1) {
            int q = low[x], e = 0;
            while (x % q == 0) x /= q, e++;
            s ^= e;
        }
    }
    for (int i = 0; s != 0 && box == 0 && i < n; i++) {
        int x = a[i], rest = a[i], best = a[i];
        while (rest > 1) {
            int q = low[rest], e = 0, pw = 1;
            while (rest % q == 0) rest /= q, e++;
            if ((e ^ s) < e) {
                for (int k = 0; k < e - (e ^ s); k++) pw *= q;
                if (x / pw < best) best = x / pw;
            }
        }
        if (best < x) {
            box = i + 1;
            *medals = best;
        }
    }
    free(low);
    return box;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int medals;
    int box = winning_move(n, a, &medals);
    printf("%d %d\n", box, medals);
    free(a);
    return 0;
}
