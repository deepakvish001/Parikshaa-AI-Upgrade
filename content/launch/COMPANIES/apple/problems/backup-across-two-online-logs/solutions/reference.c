#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Window k of a is [as[k], ae[k]), of b is [bs[k], be[k]). */
int finish_minute(int n, const int* as, const int* ae, int m, const int* bs, const int* be, int setup, int need) {
    int left = need;
    int i = 0, j = 0;
    while (i < n && j < m) {
        int low = as[i] > bs[j] ? as[i] : bs[j];
        int high = ae[i] < be[j] ? ae[i] : be[j];
        int useful = high - low - setup;
        if (useful >= left) return low + setup + left;
        if (useful > 0) left -= useful;
        if (ae[i] < be[j]) i++;
        else j++;
    }
    return -1;
}

int main(void) {
    int n, m, setup, need;
    if (scanf("%d %d %d %d", &n, &m, &setup, &need) != 4) return 0;
    static int as[20005], ae[20005], bs[20005], be[20005];
    for (int i = 0; i < n; i++) scanf("%d %d", &as[i], &ae[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &bs[i], &be[i]);
    printf("%d\n", finish_minute(n, as, ae, m, bs, be, setup, need));
    return 0;
}
