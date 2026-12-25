#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fewest_repaints(const char* s, const int* k, int m) {
    int n = (int)strlen(s), even = 0, odd = 0, full = 0;
    for (int j = 0; j < m; j++) {
        if (k[j] == n) full = 1;
        else if (k[j] % 2 == 0) even = 1;
        else if (k[j] >= 3) odd = 1;
    }
    int* groups = (int*)calloc((size_t)n * 26, sizeof(int));
    for (int i = 0; i < n; i++) {
        int key;
        if (even || (odd && full && n % 2 == 0)) key = 0;
        else if (odd) key = i % 2;
        else if (full) key = i < n - 1 - i ? i : n - 1 - i;
        else key = i;
        groups[key * 26 + s[i] - 'a']++;
    }
    int answer = 0;
    for (int g = 0; g < n; g++) {
        int total = 0, most = 0;
        for (int c = 0; c < 26; c++) {
            int v = groups[g * 26 + c];
            total += v;
            if (v > most) most = v;
        }
        answer += total - most;
    }
    free(groups);
    return answer;
}

int main(void) {
    static char s[100005];
    static int k[100005];
    int n, m;
    if (scanf("%d %d %100001s", &n, &m, s) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d", &k[i]);
    printf("%d\n", fewest_repaints(s, k, m));
    return 0;
}
