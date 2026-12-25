#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Group i is the string groups + i * 61. Writes the status and returns the struck count. */
int read_ledger(int n, int m, const char* groups, const int* parity, char* status) {
    unsigned long long row[60] = {0};
    int value[60] = {0};
    int struck = 0;
    for (int k = 0; k < m; k++) {
        unsigned long long mask = 0;
        for (int i = 0; i < n; i++) mask = mask * 2 + (groups[k * 61 + i] - '0');
        int p = parity[k];
        for (int high = n - 1; high >= 0 && mask; high--) {
            if (!(mask >> high & 1)) continue;
            if (!row[high]) {
                row[high] = mask;
                value[high] = p;
                break;
            }
            mask ^= row[high];
            p ^= value[high];
        }
        if (!mask && p) struck++;
    }
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < i; j++) {
            if ((row[i] >> j & 1) && row[j]) {
                row[i] ^= row[j];
                value[i] ^= value[j];
            }
        }
    }
    for (int j = n - 1; j >= 0; j--) {
        if (row[j] == (1ULL << j)) status[n - 1 - j] = value[j] ? 'M' : 'P';
        else status[n - 1 - j] = '?';
    }
    status[n] = 0;
    return struck;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    char* groups = (char*)calloc((size_t)(m + 1), 61);
    int* parity = (int*)calloc((size_t)(m + 1), sizeof(int));
    for (int i = 0; i < m; i++) scanf("%60s %d", groups + i * 61, &parity[i]);
    char status[61];
    printf("%d\n", read_ledger(n, m, groups, parity, status));
    printf("%s\n", status);
    free(groups);
    free(parity);
    return 0;
}
