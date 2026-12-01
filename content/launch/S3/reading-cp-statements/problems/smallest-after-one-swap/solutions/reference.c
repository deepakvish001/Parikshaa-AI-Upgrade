#include <stdio.h>
#include <string.h>

/* Counting sort of the digits gives the smallest string; fix its first difference
   with 1 swap, taking the last copy of the wanted digit. */
static char s[200005], goal[200005];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        if (scanf("%d %200004s", &n, s) != 2) return 0;
        int cnt[10] = {0};
        for (int k = 0; k < n; k++) cnt[s[k] - '0']++;
        int w = 0;
        for (int d = 0; d < 10; d++)
            while (cnt[d]--) goal[w++] = (char)('0' + d);
        int i = 0;
        while (i < n && s[i] == goal[i]) i++;
        if (i < n) {
            int j = n - 1;
            while (s[j] != goal[i]) j--;
            char c = s[i];
            s[i] = s[j];
            s[j] = c;
        }
        puts(s);
    }
    return 0;
}
