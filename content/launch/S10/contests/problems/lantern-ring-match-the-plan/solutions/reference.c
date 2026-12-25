#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of good turns and writes the fewest presses (-1 if none). */
int lantern_turns(int n, int m, const int* a, const int* b, int* presses) {
    int* da = (int*)malloc(n * sizeof(int));
    int* db = (int*)malloc(n * sizeof(int));
    int* fail = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) {
        da[i] = (a[(i + 1) % n] - a[i] + m) % m;
        db[i] = (b[(i + 1) % n] - b[i] + m) % m;
    }
    for (int i = 1, k = 0; i < n; i++) {
        while (k > 0 && db[i] != db[k]) k = fail[k - 1];
        if (db[i] == db[k]) k++;
        fail[i] = k;
    }
    int good = 0, best = -1;
    for (int j = 0, k = 0; j < 2 * n - 1; j++) {
        int d = da[j % n];
        while (k > 0 && d != db[k]) k = fail[k - 1];
        if (d == db[k]) k++;
        if (k == n) {
            int x = (b[0] - a[j - n + 1] + m) % m;
            good++;
            if (best < 0 || x < best) best = x;
            k = fail[k - 1];
        }
    }
    free(da);
    free(db);
    free(fail);
    *presses = best;
    return good;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &b[i]);
    int presses;
    int good = lantern_turns(n, m, a, b, &presses);
    printf("%d %d\n", good, presses);
    free(a);
    free(b);
    return 0;
}
