#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns 1 if Red is ahead, 2 if Blue is ahead, 0 for a tie. */
int who_leads(long long g1, long long s1, long long b1, long long g2, long long s2, long long b2) {
    long long red[3] = {g1, g1 + s1 + b1, s1};
    long long blue[3] = {g2, g2 + s2 + b2, s2};
    for (int i = 0; i < 3; i++) {
        if (red[i] != blue[i]) return red[i] > blue[i] ? 1 : 2;
    }
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    const char* words[] = {"TIE", "RED", "BLUE"};
    while (t--) {
        long long g1, s1, b1, g2, s2, b2;
        if (scanf("%lld %lld %lld %lld %lld %lld", &g1, &s1, &b1, &g2, &s2, &b2) != 6) return 0;
        puts(words[who_leads(g1, s1, b1, g2, s2, b2)]);
    }
    return 0;
}
