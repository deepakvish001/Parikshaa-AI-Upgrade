#include <stdio.h>

long long stringTotal(const int *bulbs, int count) {
    long long total = 0;
    int n = sizeof(bulbs) / sizeof(bulbs[0]);
    for (int i = 0; i < n; i++) total += bulbs[i];
    return total;
}

static int box[1100];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int count;
        if (scanf("%d", &count) != 1) return 0;
        for (int i = 0; i < count; i++)
            if (scanf("%d", &box[i]) != 1) return 0;
        /* left-over numbers after the string: they are not part of it */
        box[count] = 7777;
        box[count + 1] = 8888;
        printf("%lld\n", stringTotal(box, count));
    }
    return 0;
}
