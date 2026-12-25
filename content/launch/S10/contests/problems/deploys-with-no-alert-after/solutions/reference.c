#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of deploys that get no blame. */
int safe_deploys(int n, const int* deploys, int m, const int* alerts, int w) {
    int quiet = 0;
    int j = 0;
    for (int i = 0; i < n; i++) {
        int d = deploys[i];
        while (j < m && alerts[j] < d) j++;
        int loud = j < m && alerts[j] - d <= w && (i + 1 == n || alerts[j] < deploys[i + 1]);
        if (!loud) quiet++;
    }
    return quiet;
}

int main(void) {
    int n, m, w;
    if (scanf("%d %d %d", &n, &m, &w) != 3) return 0;
    int* deploys = (int*)malloc(n * sizeof(int));
    int* alerts = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &deploys[i]);
    for (int i = 0; i < m; i++) scanf("%d", &alerts[i]);
    printf("%d\n", safe_deploys(n, deploys, m, alerts, w));
    return 0;
}
