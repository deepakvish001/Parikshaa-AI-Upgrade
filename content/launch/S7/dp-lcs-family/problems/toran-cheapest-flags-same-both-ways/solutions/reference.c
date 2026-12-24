#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int cheapest_mirror(const int* price, const char* s) {
    int n = strlen(s);
    int* row = (int*)calloc(n, sizeof(int));
    for (int i = n - 2; i >= 0; i--) {
        int inner = 0;
        for (int j = i + 1; j < n; j++) {
            int keep = row[j];
            if (s[i] == s[j]) {
                row[j] = inner;
            } else {
                int left = keep + price[s[i] - 'a'];
                int right = row[j - 1] + price[s[j] - 'a'];
                row[j] = left < right ? left : right;
            }
            inner = keep;
        }
    }
    int answer = row[n - 1];
    free(row);
    return answer;
}

int main(void) {
    int price[26];
    for (int i = 0; i < 26; i++) {
        if (scanf("%d", &price[i]) != 1) return 0;
    }
    static char s[1600];
    if (scanf("%1599s", s) != 1) return 0;
    printf("%d\n", cheapest_mirror(price, s));
    return 0;
}
