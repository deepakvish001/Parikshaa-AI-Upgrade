#include <stdio.h>
#include <string.h>

/* 256 MB with 1 MB = 2^20 bytes. The largest grid needs 8 * 10^12 bytes: long long. */
int main(void) {
    const long long LIMIT = 256LL * 1024 * 1024;
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int q = 0; q < t; q++) {
        long long r, c;
        char type[16];
        scanf("%lld %lld %15s", &r, &c, type);
        int size = 8;
        if (strcmp(type, "char") == 0) size = 1;
        else if (strcmp(type, "int") == 0) size = 4;
        long long need = r * c * size;
        printf("%lld %s\n", need, need <= LIMIT ? "FITS" : "TOO-BIG");
    }
    return 0;
}
