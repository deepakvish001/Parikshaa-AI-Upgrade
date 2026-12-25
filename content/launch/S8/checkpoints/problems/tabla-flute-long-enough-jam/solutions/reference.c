#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Slot i of Meera is as[i]..ae[i], slot j of Irfan is bs[j]..be[j]. Writes the jams and the minutes. */
void jam_time(int n, const int* as, const int* ae, int m, const int* bs, const int* be, int need, long long* jams, long long* total) {
    int i = 0, j = 0;
    *jams = 0;
    *total = 0;
    while (i < n && j < m) {
        int end = ae[i] < be[j] ? ae[i] : be[j];
        int start = as[i] > bs[j] ? as[i] : bs[j];
        if (end - start >= need) {
            *jams += 1;
            *total += end - start;
        }
        if (ae[i] < be[j]) i++;
        else j++;
    }
}

int main(void) {
    int n, m, need;
    if (scanf("%d %d %d", &n, &m, &need) != 3) return 0;
    static int as[30000], ae[30000], bs[30000], be[30000];
    for (int i = 0; i < n; i++) scanf("%d %d", &as[i], &ae[i]);
    for (int j = 0; j < m; j++) scanf("%d %d", &bs[j], &be[j]);
    long long jams, total;
    jam_time(n, as, ae, m, bs, be, need, &jams, &total);
    printf("%lld %lld\n", jams, total);
    return 0;
}
