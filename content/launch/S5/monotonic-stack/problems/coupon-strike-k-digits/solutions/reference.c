#include <stdio.h>
#include <string.h>

#define MAXN 200005

static char s[MAXN], st[MAXN];

/* Strike out exactly k digits of s so that the digits left make the smallest number.
   Writes the answer (no leading zeros, "0" if nothing is left) into out. */
void smallest_after_strike(const char *s, int k, char *out) {
    int top = -1; /* st[0..top] are the kept digits; while strikes are left, they never go down */
    for (int i = 0; s[i]; i++) {
        char c = s[i];
        while (k > 0 && top >= 0 && st[top] > c) { /* strike a bigger digit before a smaller one */
            top--;
            k--;
        }
        st[++top] = c;
    }
    top -= k; /* digits never go down: the last k are the biggest */
    int first = 0;
    while (first <= top && st[first] == '0') first++;
    if (first > top) {
        strcpy(out, "0");
        return;
    }
    memcpy(out, st + first, top - first + 1);
    out[top - first + 1] = '\0';
}

static char ans[MAXN];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int k;
        scanf("%s %d", s, &k);
        smallest_after_strike(s, k, ans);
        puts(ans);
    }
    return 0;
}
