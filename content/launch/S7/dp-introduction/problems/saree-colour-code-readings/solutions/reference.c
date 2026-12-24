#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_readings(const char* slip) {
    int n = strlen(slip);
    long long before = 0, last = 1;
    for (int i = 0; i < n; i++) {
        long long now = slip[i] != '0' ? last : 0;
        if (i >= 1) {
            int two = (slip[i - 1] - '0') * 10 + (slip[i] - '0');
            if (two >= 10 && two <= 26) now = (now + before) % 1000000007;
        }
        before = last;
        last = now;
    }
    return (int)last;
}

int main(void) {
    static char slip[100005];
    if (scanf("%100000s", slip) != 1) return 0;
    printf("%d\n", count_readings(slip));
    return 0;
}
