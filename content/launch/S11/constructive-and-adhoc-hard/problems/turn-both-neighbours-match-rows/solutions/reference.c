#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* brings the zeros to the left and returns the packed block that stays, as one number */
static int settle(const char* word, int* picks, int* size) {
    int n = strlen(word);
    char* row = (char*)malloc(n + 1);
    memcpy(row, word, n + 1);
    int first = 0, count = 0;
    *size = 0;
    for (int p = 0; p < n; p++) {
        if (row[p] != '0') continue;
        int q = p;
        int top = count ? first + count - 1 : -1;
        while (q - 2 > top) {
            row[q - 2] ^= 1;
            row[q] ^= 1;
            picks[(*size)++] = q;
            q -= 2;
        }
        if (count == 0) {
            first = q;
            count = 1;
        } else if (q - top == 1) {
            count++;
        } else {
            row[top] ^= 1;
            row[q] ^= 1;
            picks[(*size)++] = q;
            count--;
        }
    }
    free(row);
    return count ? count * 2 + first : 0;
}

/* Writes the picked places (from 1) into picks and returns how many, or -1 if s cannot become t. */
int match_rows(const char* s, const char* t, int* picks) {
    int* back = (int*)malloc(400000 * sizeof(int));
    int size = 0, other = 0;
    int form_s = settle(s, picks, &size);
    int form_t = settle(t, back, &other);
    if (form_s != form_t) {
        free(back);
        return -1;
    }
    while (other > 0) picks[size++] = back[--other];
    free(back);
    return size;
}

int main(void) {
    int cases;
    if (scanf("%d", &cases) != 1) return 0;
    char s[1005], t[1005];
    int* picks = (int*)malloc(800000 * sizeof(int));
    while (cases--) {
        int n;
        if (scanf("%d %1000s %1000s", &n, s, t) != 3) return 0;
        int q = match_rows(s, t, picks);
        printf("%d", q);
        for (int i = 0; i < q; i++) printf(" %d", picks[i]);
        putchar('\n');
    }
    free(picks);
    return 0;
}
