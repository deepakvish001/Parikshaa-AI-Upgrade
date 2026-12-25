#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the number of runs whose OR equals their length. */
long long matching_groups(const int* a, int n) {
    int groups[40][3], fresh[40][3];
    int size = 0;
    long long total = 0;
    for (int r = 0; r < n; r++) {
        fresh[0][0] = a[r];
        fresh[0][1] = r;
        fresh[0][2] = r;
        int m = 1;
        for (int i = 0; i < size; i++) {
            int value = groups[i][0] | a[r];
            if (fresh[m - 1][0] == value) {
                fresh[m - 1][1] = groups[i][1];
            } else {
                fresh[m][0] = value;
                fresh[m][1] = groups[i][1];
                fresh[m][2] = groups[i][2];
                m++;
            }
        }
        memcpy(groups, fresh, sizeof(fresh));
        size = m;
        for (int i = 0; i < size; i++) {
            int start = r + 1 - groups[i][0];
            if (groups[i][1] <= start && start <= groups[i][2]) total++;
        }
    }
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", matching_groups(a, n));
    free(a);
    return 0;
}
