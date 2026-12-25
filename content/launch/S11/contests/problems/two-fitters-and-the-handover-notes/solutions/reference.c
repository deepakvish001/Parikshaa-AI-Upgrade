#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i], b[i] are the minutes Meera and Kabir need for pump i. Return the earliest end time. */
int earliest_finish(int n, const int* a, const int* b, int s) {
    const int NONE = 1000000000;
    int cap = 0;
    for (int i = 0; i < n; i++) cap += a[i] + s;
    int* meera = (int*)malloc((cap + 1) * sizeof(int));
    int* kabir = (int*)malloc((cap + 1) * sizeof(int));
    int* nm = (int*)malloc((cap + 1) * sizeof(int));
    int* nk = (int*)malloc((cap + 1) * sizeof(int));
    for (int t = 0; t <= cap; t++) meera[t] = kabir[t] = NONE;
    meera[a[0]] = 0;
    kabir[0] = b[0];
    for (int i = 1; i < n; i++) {
        int x = a[i], y = b[i];
        for (int t = 0; t <= cap; t++) {
            int stay = t >= x ? meera[t - x] : NONE;
            int come = t >= x + s ? kabir[t - x - s] : NONE;
            nm[t] = stay < come ? stay : come;
            int keep = kabir[t] + y, move = meera[t] + y + s;
            nk[t] = keep < move ? keep : move;
        }
        int* tmp = meera;
        meera = nm;
        nm = tmp;
        tmp = kabir;
        kabir = nk;
        nk = tmp;
    }
    int best = NONE;
    for (int t = 0; t <= cap; t++) {
        int other = meera[t] < kabir[t] ? meera[t] : kabir[t];
        int end = t > other ? t : other;
        if (end < best) best = end;
    }
    free(meera); free(kabir); free(nm); free(nk);
    return best;
}

int main(void) {
    int n, s, a[150], b[150];
    if (scanf("%d %d", &n, &s) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%d\n", earliest_finish(n, a, b, s));
    return 0;
}
