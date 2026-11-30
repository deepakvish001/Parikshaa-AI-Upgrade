#include <stdio.h>
#include <stdlib.h>

#define MAXID 1000000
static int cnt[MAXID + 1]; /* static: starts at 0; each case cleans only the slots it used */

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    int *votes = malloc(sizeof(int) * 200000);
    char *out = malloc((size_t)t * 20 + 16);
    size_t len = 0;
    while (t--) {
        int n;
        if (scanf("%d", &n) != 1) return 0;
        int best_id = 0, best_cnt = 0;
        for (int i = 0; i < n; i++) {
            int v;
            if (scanf("%d", &v) != 1) return 0;
            votes[i] = v;
            cnt[v]++;
            if (cnt[v] > best_cnt || (cnt[v] == best_cnt && v < best_id)) {
                best_id = v;
                best_cnt = cnt[v];
            }
        }
        len += sprintf(out + len, "%d %d\n", best_id, best_cnt);
        for (int i = 0; i < n; i++) cnt[votes[i]] = 0;
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(votes);
    return 0;
}
