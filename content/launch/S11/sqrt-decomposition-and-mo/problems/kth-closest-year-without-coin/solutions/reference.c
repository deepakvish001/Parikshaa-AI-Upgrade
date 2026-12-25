#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define S 224

static int upto(int i, const int* before, const unsigned char* gap) {
    int j = i / S, total = before[j];
    for (int y = j * S; y <= i; y++) total += gap[y];
    return total;
}

/* Event i is (type[i], a[i], b[i]). Writes the answers of type 3 into out and returns how many. */
int closest_gaps(int m, int n, const int* years, int q, const int* type, const int* a, const int* b, int* out) {
    int blocks = m / S + 1, got = 0;
    int* have = (int*)calloc(m + 1, sizeof(int));
    int* block = (int*)calloc(blocks, sizeof(int));
    int* before = (int*)calloc(blocks + 1, sizeof(int));
    unsigned char* gap = (unsigned char*)malloc(m + 1);
    memset(gap, 1, m + 1);
    gap[0] = 0;
    for (int i = 0; i < n; i++) {
        have[years[i]]++;
        gap[years[i]] = 0;
    }
    for (int y = 1; y <= m; y++) block[y / S] += gap[y];
    for (int e = 0; e < q; e++) {
        int t = type[e], x = a[e], k = b[e];
        if (t == 1) {
            if (have[x] == 0) {
                gap[x] = 0;
                block[x / S]--;
            }
            have[x]++;
        } else if (t == 2) {
            have[x]--;
            if (have[x] == 0) {
                gap[x] = 1;
                block[x / S]++;
            }
        } else {
            for (int j = 0; j < blocks; j++) before[j + 1] = before[j] + block[j];
            int found = -1;
            if (before[blocks] >= k) {
                int low = 0, high = m;
                while (low < high) {
                    int mid = (low + high) / 2;
                    int right = x + mid < m ? x + mid : m;
                    int left = x - mid - 1 > 0 ? x - mid - 1 : 0;
                    if (upto(right, before, gap) - upto(left, before, gap) >= k) high = mid;
                    else low = mid + 1;
                }
                int d = low, inside = 0;
                if (d) {
                    int right = x + d - 1 < m ? x + d - 1 : m;
                    int left = x - d > 0 ? x - d : 0;
                    inside = upto(right, before, gap) - upto(left, before, gap);
                }
                if (x - d >= 1 && gap[x - d] && k == inside + 1) found = x - d;
                else found = x + d;
            }
            out[got++] = found;
        }
    }
    free(have);
    free(block);
    free(before);
    free(gap);
    return got;
}

int main(void) {
    int m, n, q;
    if (scanf("%d %d %d", &m, &n, &q) != 3) return 0;
    int* years = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &years[i]);
    int* type = (int*)malloc(q * sizeof(int));
    int* a = (int*)malloc(q * sizeof(int));
    int* b = (int*)calloc(q, sizeof(int));
    int* out = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) {
        scanf("%d %d", &type[i], &a[i]);
        if (type[i] == 3) scanf("%d", &b[i]);
    }
    int got = closest_gaps(m, n, years, q, type, a, b, out);
    for (int i = 0; i < got; i++) printf("%d\n", out[i]);
    return 0;
}
