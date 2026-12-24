#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int best_pay(const int* t, const int* d, const int* p, int n) {
    static int own[5001], lent[5001];
    int order[200];
    for (int i = 0; i < n; i++) {
        int j = i;
        while (j > 0 && d[order[j - 1]] > d[i]) {
            order[j] = order[j - 1];
            j--;
        }
        order[j] = i;
    }
    for (int k = 0; k < n; k++) {
        int i = order[k];
        int need = t[i], due = d[i], pay = p[i];
        for (int x = due; x >= need; x--)
            if (lent[x - need] + pay > lent[x]) lent[x] = lent[x - need] + pay;
        if (need <= due)
            for (int x = 0; x <= 5000; x++)
                if (own[x] + pay > lent[x]) lent[x] = own[x] + pay;
        for (int x = due; x >= need; x--)
            if (own[x - need] + pay > own[x]) own[x] = own[x - need] + pay;
    }
    int best = 0;
    for (int x = 0; x <= 5000; x++) {
        if (own[x] > best) best = own[x];
        if (lent[x] > best) best = lent[x];
    }
    return best;
}

int main(void) {
    int n, t[200], d[200], p[200];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d %d", &t[i], &d[i], &p[i]);
    printf("%d\n", best_pay(t, d, p, n));
    return 0;
}
