#include <stdio.h>
#include <string.h>

/* C has no growing list, so each shelf is a pile kept as a chain inside fixed arrays:
   top[i] is the newest book on shelf i (or -1), below[b] is the book under book b, cnt[i] the size. */
static int top[100001];
static int cnt[100001];
static long long book[30000];
static int below[30000];

int main(void) {
    int s, q;
    if (scanf("%d %d", &s, &q) != 2) return 0;
    for (int i = 0; i <= s; i++) top[i] = -1;
    int used = 0;
    char kind[8];
    for (int k = 0; k < q; k++) {
        int i;
        scanf("%7s %d", kind, &i);
        if (strcmp(kind, "add") == 0) {
            long long x;
            scanf("%lld", &x);
            book[used] = x;
            below[used] = top[i];
            top[i] = used;
            used++;
            cnt[i]++;
        } else if (strcmp(kind, "take") == 0) {
            if (top[i] == -1) {
                printf("EMPTY\n");
            } else {
                printf("%lld\n", book[top[i]]);
                top[i] = below[top[i]];
                cnt[i]--;
            }
        } else {
            printf("%d\n", cnt[i]);
        }
    }
    return 0;
}
