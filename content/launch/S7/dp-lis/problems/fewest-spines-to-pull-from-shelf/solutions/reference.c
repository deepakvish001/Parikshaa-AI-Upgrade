#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* The smallest number of books to pull off. */
int books_to_pull(int n, const int* t) {
    static int keep[2005];
    int longest = 0;
    for (int i = 0; i < n; i++) {
        keep[i] = 1;
        for (int j = 0; j < i; j++)
            if (t[j] <= t[i] && keep[j] + 1 > keep[i]) keep[i] = keep[j] + 1;
        if (keep[i] > longest) longest = keep[i];
    }
    return n - longest;
}

int main(void) {
    int n;
    static int t[2005];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &t[i]);
    printf("%d\n", books_to_pull(n, t));
    return 0;
}
