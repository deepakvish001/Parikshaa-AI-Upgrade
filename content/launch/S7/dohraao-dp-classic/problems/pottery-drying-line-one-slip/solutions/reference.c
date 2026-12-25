#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int most_pots(int n, const int* h) {
    static int clean[2000], used[2000];
    int best = 0;
    for (int i = 0; i < n; i++) {
        clean[i] = 1;
        used[i] = 1;
        for (int j = 0; j < i; j++) {
            if (h[j] < h[i]) {
                if (clean[j] >= clean[i]) clean[i] = clean[j] + 1;
                if (used[j] >= used[i]) used[i] = used[j] + 1;
            } else if (clean[j] >= used[i]) used[i] = clean[j] + 1;
        }
        if (clean[i] > best) best = clean[i];
        if (used[i] > best) best = used[i];
    }
    return best;
}

int main(void) {
    static int h[2000];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    printf("%d\n", most_pots(n, h));
    return 0;
}
