#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long singles(char ch) {
    if (ch == '*') return 9;
    return ch == '0' ? 0 : 1;
}

long long doubles(char first, char second) {
    if (first == '*') {
        if (second == '*') return 15;
        return second <= '6' ? 2 : 1;
    }
    if (first == '1') return second == '*' ? 9 : 1;
    if (first == '2') {
        if (second == '*') return 6;
        return second <= '6' ? 1 : 0;
    }
    return 0;
}

int count_readings(const char* note) {
    long long before = 0, last = 1;
    char previous = '0';
    for (int i = 0; note[i] != '\0'; i++) {
        long long ways = (singles(note[i]) * last + doubles(previous, note[i]) * before) % 1000000007;
        before = last;
        last = ways;
        previous = note[i];
    }
    return (int)last;
}

int main(void) {
    static char note[100005];
    if (scanf("%100004s", note) != 1) return 0;
    printf("%d\n", count_readings(note));
    return 0;
}
