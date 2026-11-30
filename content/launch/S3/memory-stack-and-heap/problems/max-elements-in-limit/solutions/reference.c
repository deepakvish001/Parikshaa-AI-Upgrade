#include <stdio.h>
#include <string.h>

/* M * 2^20 reaches 2^32: long long. */
int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int q = 0; q < t; q++) {
        long long m;
        char type[16];
        scanf("%lld %15s", &m, type);
        int size = 8;
        if (strcmp(type, "char") == 0) size = 1;
        else if (strcmp(type, "int") == 0) size = 4;
        printf("%lld\n", m * 1024LL * 1024LL / size);
    }
    return 0;
}
