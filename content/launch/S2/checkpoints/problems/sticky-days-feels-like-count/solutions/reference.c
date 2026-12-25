#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int feels(int t, int h) {
    return h > 60 ? t + (h - 60) / 4 : t;
}

int hot_days(const int* t, const int* h, int n, int limit) {
    int days = 0;
    for (int i = 0; i < n; i++) {
        if (feels(t[i], h[i]) >= limit) days++;
    }
    return days;
}

int main(void) {
    int n, limit;
    static int t[1005], h[1005];
    if (scanf("%d %d", &n, &limit) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &t[i]);
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    printf("%d\n", hot_days(t, h, n, limit));
    return 0;
}
