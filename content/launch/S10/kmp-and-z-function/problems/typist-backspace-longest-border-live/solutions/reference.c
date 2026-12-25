#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write one reading for every key into out. */
void meter_readings(const char* keys, int* out) {
    int q = strlen(keys);
    int* pi = (int*)calloc(q + 1, sizeof(int));
    int (*rows)[26] = (int (*)[26])calloc(q + 1, sizeof(*rows));
    int len = 0;
    for (int i = 0; i < q; i++) {
        if (keys[i] == '<') {
            if (len > 0) len--;
        } else {
            int c = keys[i] - 'a';
            int row[26] = {0};
            if (len > 0) memcpy(row, rows[pi[len]], sizeof(row));
            pi[len + 1] = row[c];
            row[c] = len + 1;
            memcpy(rows[len], row, sizeof(row));
            len++;
        }
        out[i] = pi[len];
    }
    free(pi);
    free(rows);
}

static char KEYS[100005];
static int OUT[100005];

int main(void) {
    if (scanf("%100000s", KEYS) != 1) return 0;
    meter_readings(KEYS, OUT);
    int q = strlen(KEYS);
    for (int i = 0; i < q; i++) printf("%d ", OUT[i]);
    printf("\n");
    return 0;
}
