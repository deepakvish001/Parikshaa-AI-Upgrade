#include <stdio.h>
#include <string.h>

/* The fixed order of the categories: it breaks ties between equal counts. */
static const char* CATS[5] = {"misread", "edge-case", "overflow", "algorithm", "typo"};

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int cnt[5] = {0, 0, 0, 0, 0};
    int best_day = 0, latest = 0;
    for (int k = 0; k < n; k++) {
        int day;
        char id[16], cat[16];
        scanf("%d %15s %15s", &day, id, cat);
        int c = 0;
        while (strcmp(CATS[c], cat) != 0) c++;
        if (day >= best_day) { /* on the same day, the later line is the more recent one */
            best_day = day;
            latest = c;
        }
        cnt[c]++;
    }
    /* 5 categories: pick the best remaining one 5 times (most frequent, then smallest position). */
    int used[5] = {0, 0, 0, 0, 0};
    for (int r = 0; r < 5; r++) {
        int pick = -1;
        for (int c = 0; c < 5; c++)
            if (!used[c] && (pick < 0 || cnt[c] > cnt[pick])) pick = c;
        used[pick] = 1;
        if (cnt[pick] > 0) printf("%s %d\n", CATS[pick], cnt[pick]);
    }
    printf("%s\n", CATS[latest]);
    return 0;
}
