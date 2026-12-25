#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long count_readings(int top, const char* s) {
    long long three = 0, two = 0, one = 1;
    for (int i = 0; s[i]; i++) {
        long long now = 0, before[3] = {one, two, three};
        int value = 0, place = 1;
        for (int size = 1; size <= 3 && size <= i + 1; size++) {
            int start = i + 1 - size;
            value += (s[start] - '0') * place;
            place *= 10;
            if (s[start] != '0' && value <= top) now += before[size - 1];
        }
        three = two; two = one; one = now % 1000000007;
    }
    return one;
}

int main(void) {
    int top;
    static char s[100005];
    if (scanf("%d %100000s", &top, s) != 2) return 0;
    printf("%lld\n", count_readings(top, s));
    return 0;
}
