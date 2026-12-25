#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int link_to[100001];

static int alive(int i) {
    while (link_to[i] != i) {
        link_to[i] = link_to[link_to[i]];
        i = link_to[i];
    }
    return i;
}
/* Writes the answers for k = 1..n into answers[0..n-1]. */
void separate_copies(const char* s, int n, int* answers) {
    static int z[100001], first[100001], after[100001];
    z[0] = n;
    for (int i = 1, left = 0, right = 0; i < n; i++) {
        int m = 0;
        if (i < right) m = z[i - left] < right - i ? z[i - left] : right - i;
        while (i + m < n && s[m] == s[i + m]) m++;
        z[i] = m;
        if (i + m > right) left = i, right = i + m;
    }
    for (int i = 0; i <= n; i++) first[i] = -1, link_to[i] = i;
    for (int i = 0; i < n; i++) {
        after[i] = first[z[i]];
        first[z[i]] = i;
    }
    for (int k = 1; k <= n; k++) {
        for (int i = first[k - 1]; i >= 0; i = after[i]) link_to[i] = i + 1;
        int copies = 0;
        for (int at = 0; at < n;) {
            copies++;
            at = alive(at + k < n ? at + k : n);
        }
        answers[k - 1] = copies;
    }
}

int main(void) {
    static char s[100005];
    static int answers[100001];
    if (scanf("%100000s", s) != 1) return 0;
    int n = (int)strlen(s);
    separate_copies(s, n, answers);
    for (int i = 0; i < n; i++) printf("%d ", answers[i]);
    printf("\n");
    return 0;
}
