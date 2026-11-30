#include <stdio.h>

static char s[500005];

int main(void) {
    int n;
    if (scanf("%d %500002s", &n, s) != 2) return 0;
    /* Cut after p mangoes: zeros_left = raw mangoes in s[1..p], ones_right = ripe ones after. */
    int ones_right = 0;
    for (int i = 0; i < n; i++) ones_right += (s[i] == '1');
    int zeros_left = 0, best = -1, best_cut = 0;
    for (int p = 1; p < n; p++) {
        if (s[p - 1] == '0') zeros_left++;
        else ones_right--;
        int score = zeros_left + ones_right;
        if (score > best) { best = score; best_cut = p; }
    }
    printf("%d %d\n", best, best_cut);
    return 0;
}
