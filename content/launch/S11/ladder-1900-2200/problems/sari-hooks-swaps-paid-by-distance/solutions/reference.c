#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* home[i] (i = 1..n) is where the sari on hook i belongs.
   Write the swaps into first and second and return their number. */
int plan_swaps(int n, const int* home, int* first, int* second) {
    int* at = (int*)malloc(sizeof(int) * (n + 1));
    memcpy(at, home, sizeof(int) * (n + 1));
    int k = 0;
    for (int target = n; target >= 1; target--) {
        int pos = 1;
        while (at[pos] != target) pos++;
        for (int j = pos + 1; j <= target; j++) {
            if (at[j] <= pos) {
                first[k] = pos;
                second[k] = j;
                k++;
                int t = at[pos];
                at[pos] = at[j];
                at[j] = t;
                pos = j;
            }
        }
    }
    free(at);
    return k;
}

static int first_hook[200000], second_hook[200000];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* home = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &home[i]);
    int k = plan_swaps(n, home, first_hook, second_hook);
    printf("%d\n", k);
    for (int i = 0; i < k; i++) printf("%d %d\n", first_hook[i], second_hook[i]);
    free(home);
    return 0;
}
