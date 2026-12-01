#include <stdio.h>
#include <string.h>

static char s[80];
static int n;
/* starts[k], lens[k]: where number k of the split begins in s, and its length. */
static int starts[80], lens[80], count_parts;

/* Writes a + b (digit strings, no leading zeros, up to 30 digits) into r. Too big for long long. */
void add_strings(const char *a, int la, const char *b, int lb, char *r, int *lr) {
    char tmp[80];
    int i = la - 1, j = lb - 1, carry = 0, k = 0;
    while (i >= 0 || j >= 0 || carry) {
        int d = carry;
        if (i >= 0) d += a[i--] - '0';
        if (j >= 0) d += b[j--] - '0';
        tmp[k++] = (char)('0' + d % 10);
        carry = d / 10;
    }
    for (int q = 0; q < k; q++) r[q] = tmp[k - 1 - q];
    *lr = k;
}

/* The last two numbers are s[ia..ia+la-1] and s[ib..ib+lb-1]; the next one must be their sum. */
int follows(int ia, int la, int ib, int lb, int pos) {
    char c[80];
    int lc;
    add_strings(s + ia, la, s + ib, lb, c, &lc);
    if (pos + lc > n || memcmp(s + pos, c, lc) != 0) return 0;
    starts[count_parts] = pos;
    lens[count_parts] = lc;
    count_parts++;
    if (pos + lc == n) return 1;
    if (follows(ib, lb, pos, lc, pos + lc)) return 1;
    count_parts--;
    return 0;
}

/* Returns 1 and fills starts/lens/count_parts with the first split, else 0. */
int find_split(void) {
    n = (int)strlen(s);
    for (int l1 = 1; l1 < n; l1++) {
        /* No leading zeros: a longer first number than "0" can never start with 0. */
        if (l1 > 1 && s[0] == '0') break;
        for (int l2 = 1; l2 < n - l1; l2++) {
            /* Bound: the third number is at least as long as the longer of the first two. */
            if ((l1 > l2 ? l1 : l2) > n - l1 - l2) break;
            if (l2 > 1 && s[l1] == '0') break;
            starts[0] = 0; lens[0] = l1;
            starts[1] = l1; lens[1] = l2;
            count_parts = 2;
            if (follows(0, l1, l1, l2, l1 + l2)) return 1;
        }
    }
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        scanf("%79s", s);
        if (!find_split()) {
            printf("NO\n");
        } else {
            printf("YES\n");
            for (int k = 0; k < count_parts; k++) {
                if (k) putchar('+');
                printf("%.*s", lens[k], s + starts[k]);
            }
            putchar('\n');
        }
    }
    return 0;
}
