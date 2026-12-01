#include <stdio.h>

static char s[200005];

int main(void) {
    int n, k;
    if (scanf("%d %d %200004s", &n, &k, s) != 3) return 0;
    /* count[c] = copies of letter c in the window s[left..right]; distinct = letters with count > 0. */
    int count[26] = {0};
    int distinct = 0, left = 0, best = 0;
    for (int right = 0; right < n; right++) {
        int c = s[right] - 'a';
        if (count[c] == 0) distinct++;
        count[c]++;
        while (distinct > k) {
            int d = s[left] - 'a';
            count[d]--;
            if (count[d] == 0) distinct--; /* the last copy of that letter left */
            left++;
        }
        if (right - left + 1 > best) best = right - left + 1;
    }
    printf("%d\n", best);
    return 0;
}
