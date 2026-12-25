#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* rack has size m + n; change it in place. */
void merge_bundles(int* rack, int m, const int* bundle, int n) {
    int i = m - 1, j = n - 1, slot = m + n - 1;
    while (j >= 0) {
        if (i >= 0 && rack[i] > bundle[j]) rack[slot] = rack[i--];
        else rack[slot] = bundle[j--];
        slot--;
    }
}

static int rack[100005], bundle[50005];

int main(void) {
    int m, n;
    if (scanf("%d %d", &m, &n) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d", &rack[i]);
    for (int i = 0; i < n; i++) scanf("%d", &bundle[i]);
    merge_bundles(rack, m, bundle, n);
    for (int i = 0; i < m + n; i++) printf("%d%c", rack[i], i + 1 < m + n ? ' ' : '\n');
    return 0;
}
