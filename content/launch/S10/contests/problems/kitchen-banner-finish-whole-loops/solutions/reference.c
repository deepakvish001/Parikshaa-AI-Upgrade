#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int letters_left(const char* s) {
    int n = (int)strlen(s);
    int* pi = (int*)calloc(n, sizeof(int));
    for (int i = 1; i < n; i++) {
        int j = pi[i - 1];
        while (j > 0 && s[i] != s[j]) j = pi[j - 1];
        if (s[i] == s[j]) j++;
        pi[i] = j;
    }
    long long best = n;
    int border = pi[n - 1];
    while (1) {
        long long p = n - border;
        long long copies = (n + p - 1) / p;
        if (copies < 2) copies = 2;
        if (p * copies - n < best) best = p * copies - n;
        if (border == 0) break;
        border = pi[border - 1];
    }
    free(pi);
    return (int)best;
}

int main(void) {
    static char s[200005];
    if (scanf("%200000s", s) != 1) return 0;
    printf("%d\n", letters_left(s));
    return 0;
}
