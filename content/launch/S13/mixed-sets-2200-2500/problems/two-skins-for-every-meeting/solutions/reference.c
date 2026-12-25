#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const int* sort_key;

static int by_key(const void* a, const void* b) {
    int x = sort_key[*(const int*)a], y = sort_key[*(const int*)b];
    return (x > y) - (x < y);
}

/* book[i] has room for n characters. Fills it and returns the number of even splits, or returns -1. */
int split_skins(int n, const int* s, char book[][502]) {
    static int order[500], wins[500], odd[500];
    for (int i = 0; i < n; i++) order[i] = i;
    sort_key = s;
    qsort(order, n, sizeof(int), by_key);
    int run = 0, odds = 0;
    for (int k = 1; k <= n; k++) {
        run += s[order[k - 1]];
        if (run < k * (k - 1)) return -1;
    }
    if (run != n * (n - 1)) return -1;
    for (int i = 0; i < n; i++) {
        wins[i] = s[i] / 2;
        if (s[order[i]] % 2 == 1) odd[odds++] = order[i];
        for (int j = 0; j < n; j++) book[i][j] = '0';
    }
    for (int t = 1; t < odds; t += 2) wins[odd[t]]++;
    sort_key = wins;
    for (int left = n; left > 0; left--) {
        qsort(order, left, sizeof(int), by_key);
        int p = order[left - 1];
        book[p][p] = '.';
        for (int k = 0; k < left - 1; k++) {
            int q = order[k];
            if (k < wins[p]) {
                book[p][q] = '2';
            } else {
                book[q][p] = '2';
                wins[q]--;
            }
        }
    }
    for (int t = 1; t < odds; t += 2) {
        int low = odd[t - 1], high = odd[t];
        if (book[low][high] == '2') {
            for (int z = 0; z < n; z++) {
                if (book[high][z] == '2' && book[z][low] == '2') {
                    book[high][z] = book[z][low] = '0';
                    book[z][high] = book[low][z] = '2';
                    break;
                }
            }
        }
        book[low][high] = book[high][low] = '1';
    }
    return odds / 2;
}

int main(void) {
    static int s[500];
    static char book[500][502];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &s[i]);
    int even = split_skins(n, s, book);
    printf("%d\n", even);
    if (even >= 0) {
        for (int i = 0; i < n; i++) {
            book[i][n] = 0;
            puts(book[i]);
        }
    }
    return 0;
}
