#include <stdio.h>
#include <stdlib.h>

/* Each pile lasts as many turns as it has binary digits; the 1s are emptied left to right. */
static int turns_for(long long x) {
    int t = 0;
    while (x > 0) {
        x /= 2;
        t++;
    }
    return t;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char *letters = malloc((size_t)n + 2);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        if (scanf("%lld", &x) != 1) return 0;
        total += turns_for(x);
    }
    long long first_one = total - n;
    for (int i = 0; i < n; i++) {
        long long turn = first_one + i + 1;
        letters[i] = (turn % 2 == 1) ? 'A' : 'B';
    }
    letters[n] = '\n';
    letters[n + 1] = '\0';
    printf("%lld\n", total);
    fwrite(letters, 1, (size_t)n + 1, stdout);
    free(letters);
    return 0;
}
