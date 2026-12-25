#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long guide_lines(const char* tanks) {
    long long n = (long long)strlen(tanks);
    long long total = 0;
    long long last_pos = 0;
    char last_kind = 0;
    for (long long i = 1; i <= n; i++) {
        char kind = tanks[i - 1];
        if (kind == '.') continue;
        long long starts = kind == last_kind ? i - last_pos : i;
        total += starts * (n - i + 1);
        last_pos = i;
        last_kind = kind;
    }
    return total;
}

static char buffer[200005];

int main(void) {
    int n;
    if (scanf("%d %200001s", &n, buffer) != 2) return 0;
    printf("%lld\n", guide_lines(buffer));
    return 0;
}
