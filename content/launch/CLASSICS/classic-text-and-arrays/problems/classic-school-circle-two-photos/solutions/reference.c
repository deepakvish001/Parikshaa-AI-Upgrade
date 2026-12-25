#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return 1 if b is a rotation of a, otherwise 0. */
int same_circle(const char* a, const char* b) {
    int n = (int)strlen(a);
    if ((int)strlen(b) != n) return 0;
    int* pi = (int*)calloc(n, sizeof(int));
    for (int i = 1, k = 0; i < n; i++) {
        while (k && b[i] != b[k]) k = pi[k - 1];
        if (b[i] == b[k]) k++;
        pi[i] = k;
    }
    int matched = 0, found = 0;
    for (int i = 0; i < 2 * n && !found; i++) {
        char ch = a[i % n];
        while (matched && ch != b[matched]) matched = pi[matched - 1];
        if (ch == b[matched]) matched++;
        if (matched == n) found = 1;
    }
    free(pi);
    return found;
}

static char first[200005], second[200005];

int main(void) {
    if (scanf("%200004s %200004s", first, second) != 2) return 0;
    puts(same_circle(first, second) ? "YES" : "NO");
    return 0;
}
