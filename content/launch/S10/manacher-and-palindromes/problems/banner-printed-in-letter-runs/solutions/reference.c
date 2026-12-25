#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the number of mirror pieces and the length of the longest one. */
void banner_mirrors(int m, const char* letters, const long long* lengths, long long* out_total, long long* out_longest) {
    long long* pre = (long long*)calloc(m + 1, sizeof(long long));
    for (int i = 0; i < m; i++) pre[i + 1] = pre[i] + lengths[i];
    int* d = (int*)calloc(m, sizeof(int));
    int left = 0, right = 0;
    long long total = 0, longest = 0;
    for (int i = 0; i < m; i++) {
        int r = 0;
        if (i < right) {
            r = d[left + right - i];
            if (right - i < r) r = right - i;
        }
        while (i - r - 1 >= 0 && i + r + 1 < m && letters[i - r - 1] == letters[i + r + 1]
               && lengths[i - r - 1] == lengths[i + r + 1]) r++;
        d[i] = r;
        if (i + r > right) { left = i - r; right = i + r; }
        long long extra = pre[i + r + 1] - pre[i + 1];
        int a = i - r - 1, b = i + r + 1;
        if (a >= 0 && b < m && letters[a] == letters[b]) extra += lengths[a] < lengths[b] ? lengths[a] : lengths[b];
        total += lengths[i] * (lengths[i] + 1) / 2 + extra;
        if (lengths[i] + 2 * extra > longest) longest = lengths[i] + 2 * extra;
    }
    *out_total = total;
    *out_longest = longest;
    free(pre);
    free(d);
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    char* letters = (char*)malloc(m);
    long long* lengths = (long long*)malloc(m * sizeof(long long));
    for (int i = 0; i < m; i++) scanf(" %c %lld", &letters[i], &lengths[i]);
    long long total, longest;
    banner_mirrors(m, letters, lengths, &total, &longest);
    printf("%lld %lld\n", total, longest);
    return 0;
}
