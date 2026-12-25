#include <string.h>

long long most_rupees(const char* s, long long pay[26][26]) {
    int n = strlen(s);
    static long long full[405][405], best[405];
    for (int i = 0; i <= n; i++)
        for (int j = 0; j <= n; j++) full[i][j] = i == j ? 0 : -1;
    for (int length = 2; length <= n; length += 2) {
        for (int i = 0; i + length <= n; i++) {
            int j = i + length;
            long long value = pay[s[i] - 'a'][s[j - 1] - 'a'];
            long long top = -1;
            if (value > 0 && full[i + 1][j - 1] >= 0) top = full[i + 1][j - 1] + value;
            for (int k = i + 2; k < j; k += 2)
                if (full[i][k] >= 0 && full[k][j] >= 0 && full[i][k] + full[k][j] > top) top = full[i][k] + full[k][j];
            full[i][j] = top;
        }
    }
    best[0] = 0;
    for (int j = 1; j <= n; j++) {
        best[j] = best[j - 1];
        for (int i = j - 2; i >= 0; i -= 2)
            if (full[i][j] >= 0 && best[i] + full[i][j] > best[j]) best[j] = best[i] + full[i][j];
    }
    return best[n];
}

int main(void) {
    static char s[405], two[5];
    static long long pay[26][26];
    int m;
    if (scanf("%400s %d", s, &m) != 2) return 0;
    for (int i = 0; i < m; i++) {
        long long amount;
        scanf("%2s %lld", two, &amount);
        pay[two[0] - 'a'][two[1] - 'a'] = amount;
    }
    printf("%lld\n", most_rupees(s, pay));
    return 0;
}
