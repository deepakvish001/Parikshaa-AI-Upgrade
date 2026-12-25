#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int* z_array(const char* s, int n) {
    int* z = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1, left = 0, right = 0; i < n; i++) {
        int k = 0;
        if (i < right) k = right - i < z[i - left] ? right - i : z[i - left];
        while (i + k < n && s[k] == s[i + k]) k++;
        z[i] = k;
        if (i + k > right) {
            left = i;
            right = i + k;
        }
    }
    return z;
}

/* Returns the number of windows carrying p and writes the first start (0 if none). */
int find_headline(const char* p, const char* t, int* first) {
    int m = strlen(p), n = strlen(t), len = m + n + 1;
    char* a_text = (char*)malloc(len + 1);
    char* b_text = (char*)malloc(len + 1);
    sprintf(a_text, "%s#%s", p, t);
    for (int i = 0; i < m; i++) b_text[i] = p[m - 1 - i];
    b_text[m] = '#';
    for (int i = 0; i < n; i++) b_text[m + 1 + i] = t[n - 1 - i];
    b_text[len] = 0;
    int* front = z_array(a_text, len);
    int* back = z_array(b_text, len);
    int total = 0;
    *first = 0;
    for (int i = 0; i + m <= n; i++) {
        int a = front[m + 1 + i];
        int good = a >= m;
        if (!good && a + 1 < m && t[i + a] == p[a + 1] && t[i + a + 1] == p[a])
            good = back[m + 1 + n - i - m] >= m - a - 2;
        total += good;
        if (good && !*first) *first = i + 1;
    }
    free(a_text);
    free(b_text);
    free(front);
    free(back);
    return total;
}

int main(void) {
    static char p[200005], t[200005];
    if (scanf("%200000s %200000s", p, t) != 2) return 0;
    int first;
    int total = find_headline(p, t, &first);
    printf("%d %d\n", total, first);
    return 0;
}
