#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int longest_feast(const char* a, const char* b) {
    static int sweet[1001], salty[1001];
    int n = strlen(a), m = strlen(b);
    for (int i = 0; i < n; i++) {
        char c = a[i];
        int diagSweet = 0, diagSalty = 0;
        for (int j = 1; j <= m; j++) {
            int oldSweet = sweet[j], oldSalty = salty[j];
            if (sweet[j - 1] > sweet[j]) sweet[j] = sweet[j - 1];
            if (salty[j - 1] > salty[j]) salty[j] = salty[j - 1];
            if (b[j - 1] == c) {
                if (c >= 'A' && c <= 'Z') {
                    if (diagSalty + 1 > sweet[j]) sweet[j] = diagSalty + 1;
                } else if (diagSweet + 1 > salty[j]) salty[j] = diagSweet + 1;
            }
            diagSweet = oldSweet;
            diagSalty = oldSalty;
        }
    }
    return sweet[m] > salty[m] ? sweet[m] : salty[m];
}

int main(void) {
    static char a[1002], b[1002];
    if (scanf("%1000s %1000s", a, b) != 2) return 0;
    printf("%d\n", longest_feast(a, b));
    return 0;
}
