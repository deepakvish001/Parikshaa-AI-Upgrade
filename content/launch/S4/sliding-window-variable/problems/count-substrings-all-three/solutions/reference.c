#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char *s = malloc((size_t)n + 2);
    scanf("%s", s);
    int cnt[128] = {0};   /* colours in the window s[left..right] */
    int left = 0;
    long long ans = 0;
    for (int right = 0; right < n; right++) {
        cnt[(int)s[right]]++;
        while (cnt['R'] > 0 && cnt['G'] > 0 && cnt['B'] > 0) {
            cnt[(int)s[left]]--;
            left++;
        }
        ans += left;   /* pieces s[i..right] with i < left hold all 3 colours */
    }
    printf("%lld\n", ans);
    free(s);
    return 0;
}
