#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* ops[3j..3j+2] = t, i, x. Writes the answers of type 2 into out and returns how many. */
int convoy_ends(int n, const long long* v, int q, const long long* ops, int* out) {
    int size = 1, count = 0;
    while (size < n) size *= 2;
    long long* total = (long long*)calloc(2 * size, sizeof(long long));
    long long* big = (long long*)calloc(2 * size, sizeof(long long));
    for (int i = 0; i < n; i++) total[size + i] = big[size + i] = v[i];
    for (int k = size - 1; k > 0; k--) {
        total[k] = total[2 * k] + total[2 * k + 1];
        big[k] = big[2 * k] > big[2 * k + 1] ? big[2 * k] : big[2 * k + 1];
    }
    for (int j = 0; j < q; j++) {
        int k = size + (int)ops[3 * j + 1] - 1;
        long long x = ops[3 * j + 2];
        if (ops[3 * j] == 1) {
            total[k] = big[k] = x;
            for (k /= 2; k; k /= 2) {
                total[k] = total[2 * k] + total[2 * k + 1];
                big[k] = big[2 * k] > big[2 * k + 1] ? big[2 * k] : big[2 * k + 1];
            }
            continue;
        }
        long long s = 0, m = 0;
        int ans = -1;
        while (1) {
            long long top = big[k] > m ? big[k] : m;
            if (s + total[k] - top >= x) {
                while (k < size) {
                    k *= 2;
                    top = big[k] > m ? big[k] : m;
                    if (s + total[k] - top < x) {
                        s += total[k];
                        m = top;
                        k++;
                    }
                }
                ans = k - size + 1;
                break;
            }
            s += total[k];
            m = top;
            while (k & 1) k /= 2;
            if (k == 0) break;
            k++;
        }
        out[count++] = ans;
    }
    free(total);
    free(big);
    return count;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long* v = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &v[i]);
    long long* ops = (long long*)malloc(3 * q * sizeof(long long));
    for (int i = 0; i < 3 * q; i++) scanf("%lld", &ops[i]);
    int* out = (int*)malloc(q * sizeof(int));
    int count = convoy_ends(n, v, q, ops, out);
    for (int i = 0; i < count; i++) printf("%d\n", out[i]);
    return 0;
}
