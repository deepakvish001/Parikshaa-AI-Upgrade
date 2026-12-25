#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 998244353LL

static long long power(long long b, long long e) {
    long long r = 1;
    for (; e; e >>= 1, b = b * b % M)
        if (e & 1) r = r * b % M;
    return r;
}

static int size;
static long long product[1 << 17], total[1 << 17];

static void pull(int k) {
    product[k] = product[2 * k] * product[2 * k + 1] % M;
    total[k] = (total[2 * k] + product[2 * k] * total[2 * k + 1]) % M;
}

static long long stretch(int a, int b) {
    long long leftP = 1, leftS = 0, rightP = 1, rightS = 0;
    for (int lo = size + a - 1, hi = size + b; lo < hi; lo >>= 1, hi >>= 1) {
        if (lo & 1) {
            leftS = (leftS + leftP * total[lo]) % M;
            leftP = leftP * product[lo] % M;
            lo++;
        }
        if (hi & 1) {
            hi--;
            rightS = (total[hi] + product[hi] * rightS) % M;
            rightP = product[hi] * rightP % M;
        }
    }
    return (leftS + leftP * rightS) % M;
}
/* p[0] is unused. Operation i is ops[i][0..3]: {1, i, x, 0} or {2, l, s, r}. Writes the answers, returns their number. */
int letter_chances(int n, const int* p, int q, int (*ops)[4], long long* out) {
    long long ratio[100] = {0};
    for (int x = 1; x < 100; x++) ratio[x] = (100 - x) * power(x, M - 2) % M;
    size = 1;
    while (size < n) size *= 2;
    for (int k = 0; k < 2 * size; k++) product[k] = 1, total[k] = 0;
    for (int i = 1; i <= n; i++) product[size + i - 1] = total[size + i - 1] = ratio[p[i]];
    for (int k = size - 1; k > 0; k--) pull(k);
    int made = 0;
    for (int i = 0; i < q; i++) {
        int* op = ops[i];
        if (op[0] == 1) {
            int k = size + op[1] - 1;
            product[k] = total[k] = ratio[op[2]];
            for (k /= 2; k > 0; k /= 2) pull(k);
        } else {
            long long top = 1 + stretch(op[1] + 1, op[2] - 1);
            long long bottom = 1 + stretch(op[1] + 1, op[3] - 1);
            out[made++] = top % M * power(bottom % M, M - 2) % M;
        }
    }
    return made;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &p[i]);
    int (*ops)[4] = calloc(q, sizeof *ops);
    for (int i = 0; i < q; i++) {
        scanf("%d %d %d", &ops[i][0], &ops[i][1], &ops[i][2]);
        if (ops[i][0] == 2) scanf("%d", &ops[i][3]);
    }
    long long* out = (long long*)calloc(q, sizeof(long long));
    int made = letter_chances(n, p, q, ops, out);
    for (int i = 0; i < made; i++) printf("%lld\n", out[i]);
    free(p); free(ops); free(out);
    return 0;
}
