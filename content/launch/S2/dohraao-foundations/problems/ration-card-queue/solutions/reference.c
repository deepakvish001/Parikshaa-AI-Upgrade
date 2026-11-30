#include <stdio.h>

#define MAX_CARD 1000000

static int cnt[MAX_CARD + 1];
static int cards[200000];

/* A card number joins the answer at the moment its box reaches 2, so it is counted once. */
int count_repeated(const int *cards, int n) {
    int repeated = 0;
    for (int k = 0; k < n; k++) {
        cnt[cards[k]]++;
        if (cnt[cards[k]] == 2) repeated++;
    }
    for (int k = 0; k < n; k++) cnt[cards[k]] = 0; /* reset only the boxes this test touched */
    return repeated;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int k = 0; k < n; k++) scanf("%d", &cards[k]);
        printf("%d\n", count_repeated(cards, n));
    }
    return 0;
}
