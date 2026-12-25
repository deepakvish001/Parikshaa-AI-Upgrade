#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* page is sorted; every number is there twice except one. Return that one. */
int lonely_token(const int* page, int size) {
    int lo = 0, hi = size - 1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        mid -= mid % 2;
        if (page[mid] == page[mid + 1]) lo = mid + 2;
        else hi = mid;
    }
    return page[lo];
}

static int all[80005], start[1005], len[1005];

int main(void) {
    int d, used = 0, q, day;
    if (scanf("%d", &d) != 1) return 0;
    for (int i = 0; i < d; i++) {
        scanf("%d", &len[i]);
        start[i] = used;
        for (int j = 0; j < len[i]; j++) scanf("%d", &all[used++]);
    }
    scanf("%d", &q);
    while (q--) {
        scanf("%d", &day);
        printf("%d\n", lonely_token(all + start[day - 1], len[day - 1]));
    }
    return 0;
}
