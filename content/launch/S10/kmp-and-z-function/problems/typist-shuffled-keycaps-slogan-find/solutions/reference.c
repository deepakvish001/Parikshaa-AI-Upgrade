#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int* codes(const char* s, int n) {
    int* out = (int*)malloc(n * sizeof(int));
    int last[26];
    for (int c = 0; c < 26; c++) last[c] = -1;
    for (int i = 0; i < n; i++) {
        if (s[i] <= '9') {
            out[i] = -1 - (s[i] - '0');
        } else {
            int c = s[i] - 'a';
            out[i] = last[c] < 0 ? 0 : i - last[c];
            last[c] = i;
        }
    }
    return out;
}

/* Returns the number of places and writes the 1-based start of the first one (or -1). */
int find_slogan(const char* p, const char* t, int* first) {
    int m = strlen(p), n = strlen(t);
    int* pat = codes(p, m);
    int* text = codes(t, n);
    int* fail = (int*)calloc(m + 1, sizeof(int));
    int k = 0;
    for (int i = 1; i < m; i++) {
        int v = pat[i];
        while (k > 0 && pat[k] != (v <= k ? v : 0)) k = fail[k];
        if (pat[k] == (v <= k ? v : 0)) k++;
        fail[i + 1] = k;
    }
    int total = 0;
    *first = -1;
    k = 0;
    for (int i = 0; i < n; i++) {
        int v = text[i];
        while (k > 0 && pat[k] != (v <= k ? v : 0)) k = fail[k];
        if (pat[k] == (v <= k ? v : 0)) k++;
        if (k == m) {
            total++;
            if (*first < 0) *first = i - m + 2;
            k = fail[k];
        }
    }
    free(pat);
    free(text);
    free(fail);
    return total;
}

static char P[100005], T[100005];

int main(void) {
    if (scanf("%100000s %100000s", P, T) != 2) return 0;
    int first;
    int total = find_slogan(P, T, &first);
    printf("%d %d\n", total, first);
    return 0;
}
