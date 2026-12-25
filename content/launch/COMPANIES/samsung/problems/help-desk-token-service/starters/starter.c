#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void desk_run(const char* kind, long long a, long long b, long long c, int stamp) {
    /* TODO: your code here */
    puts("");
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int i = 1; i <= q; i++) {
        char kind[10];
        long long a = 0, b = 0, c = 0;
        scanf("%9s", kind);
        if (kind[0] == 'A') scanf("%lld %lld %lld", &a, &b, &c);
        else if (kind[0] == 'B') scanf("%lld %lld", &a, &b);
        else if (kind[0] != 'S') scanf("%lld", &a);
        desk_run(kind, a, b, c, i);
    }
    return 0;
}
