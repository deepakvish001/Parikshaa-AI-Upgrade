#include <stdio.h>

static char s[200005];

int main(void) {
    int n, k;
    if (scanf("%d %d %200004s", &n, &k, s) != 3) return 0;
    /* count[c] = beads of colour c in the window; top = the largest count so far (never goes down). */
    int count[26] = {0};
    int top = 0, left = 0, best = 0;
    for (int right = 0; right < n; right++) {
        int c = s[right] - 'A';
        count[c]++;
        if (count[c] > top) top = count[c];
        while ((right - left + 1) - top > k) { /* repaints needed = length - top */
            count[s[left] - 'A']--;
            left++;
        }
        if (right - left + 1 > best) best = right - left + 1;
    }
    printf("%d\n", best);
    return 0;
}
