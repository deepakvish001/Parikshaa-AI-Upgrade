#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes into out the shortest block that repeats 2 or more times to make garland, or "NONE". */
void smallest_block(const char* garland, char* out) {
    int n = (int)strlen(garland);
    int* pi = (int*)calloc(n, sizeof(int));
    for (int i = 1; i < n; i++) {
        int k = pi[i - 1];
        while (k > 0 && garland[i] != garland[k]) k = pi[k - 1];
        if (garland[i] == garland[k]) k++;
        pi[i] = k;
    }
    int p = n - pi[n - 1];
    if (p < n && n % p == 0) {
        memcpy(out, garland, p);
        out[p] = '\0';
    } else {
        strcpy(out, "NONE");
    }
    free(pi);
}

int main(void) {
    static char s[100005], out[100005];
    if (scanf("%100000s", s) != 1) return 0;
    smallest_block(s, out);
    puts(out);
    return 0;
}
