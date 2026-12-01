#include <stdio.h>
#include <string.h>

#define MAXN 200005

static int prec[128];
static int right_assoc[128];
static char ops[MAXN];

/* Writes the postfix form of s into out, using the operator table prec / right_assoc. */
void to_postfix(const char *s, char *out) {
    int otop = 0, k = 0;
    for (int i = 0; s[i]; i++) {
        unsigned char c = (unsigned char)s[i];
        if (c >= 'a' && c <= 'z') out[k++] = (char)c;
        else if (c == '(') ops[otop++] = (char)c;
        else if (c == ')') {
            while (ops[otop - 1] != '(') out[k++] = ops[--otop];
            otop--;
        } else {
            int p = prec[c];
            /* Pop while the top is stronger, or equally strong and c groups left to right. */
            while (otop > 0 && ops[otop - 1] != '(' &&
                   (prec[(unsigned char)ops[otop - 1]] > p ||
                    (prec[(unsigned char)ops[otop - 1]] == p && !right_assoc[c])))
                out[k++] = ops[--otop];
            ops[otop++] = (char)c;
        }
    }
    while (otop > 0) out[k++] = ops[--otop];
    out[k] = '\0';
}

static char s[MAXN], out[MAXN];

int main(void) {
    int k, t;
    if (scanf("%d", &k) != 1) return 0;
    for (int i = 0; i < k; i++) {
        char c[4], a[4];
        int p;
        scanf("%3s %d %3s", c, &p, a);
        prec[(unsigned char)c[0]] = p;
        right_assoc[(unsigned char)c[0]] = (a[0] == 'R');
    }
    scanf("%d", &t);
    for (int q = 0; q < t; q++) {
        scanf("%200004s", s);
        to_postfix(s, out);
        puts(out);
    }
    return 0;
}
