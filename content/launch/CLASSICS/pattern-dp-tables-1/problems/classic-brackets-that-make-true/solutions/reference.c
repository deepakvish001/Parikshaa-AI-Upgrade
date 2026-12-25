#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* expr is like "T|F&T". Returns the number of bracketings that give T, mod 1000000007. */
int yes_ways(const char* expr) {
    static long long yes[200][200], no[200][200];
    const long long mod = 1000000007;
    int n = ((int)strlen(expr) + 1) / 2;
    for (int i = 0; i < n; i++) {
        yes[i][i] = expr[2 * i] == 'T';
        no[i][i] = 1 - yes[i][i];
    }
    for (int len = 2; len <= n; len++) {
        for (int i = 0; i + len <= n; i++) {
            int j = i + len - 1;
            long long total_yes = 0, total_no = 0;
            for (int k = i; k < j; k++) {
                long long a = yes[i][k], b = no[i][k];
                long long c = yes[k + 1][j], d = no[k + 1][j];
                long long every = (a + b) * (c + d);
                char rule = expr[2 * k + 1];
                long long good;
                if (rule == '&') good = a * c;
                else if (rule == '|') good = every - b * d;
                else good = a * d + b * c;
                total_yes = (total_yes + good % mod) % mod;
                total_no = (total_no + (every - good) % mod) % mod;
            }
            yes[i][j] = total_yes;
            no[i][j] = total_no;
        }
    }
    return (int)yes[0][n - 1];
}

int main(void) {
    char expr[512];
    if (scanf("%511s", expr) != 1) return 0;
    printf("%d\n", yes_ways(expr));
    return 0;
}
