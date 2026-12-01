#include <stdio.h>
#include <string.h>

static char s[16];
static int n;
static int cut_end[16]; /* cut_end[k] = last index of piece k */
static int pieces_count = 0;
static char out[2048 * 32];
static int out_len = 0;
static int ways = 0;

/* True if s[lo..hi] reads the same from both ends. */
int is_mirror(int lo, int hi) {
    while (lo < hi) {
        if (s[lo] != s[hi]) return 0;
        lo++;
        hi--;
    }
    return 1;
}

/* The pieces cut so far cover s[0..start-1]. */
void place(int start) {
    if (start == n) {
        int from = 0;
        for (int k = 0; k < pieces_count; k++) {
            if (k) out[out_len++] = ' ';
            for (int i = from; i <= cut_end[k]; i++) out[out_len++] = s[i];
            from = cut_end[k] + 1;
        }
        out[out_len++] = '\n';
        ways++;
        return;
    }
    /* Try the next piece s[start..end], the shortest first. */
    for (int end = start; end < n; end++) {
        if (is_mirror(start, end)) {
            cut_end[pieces_count++] = end;
            place(end + 1);
            pieces_count--; /* undo */
        }
    }
}

int main(void) {
    if (scanf("%15s", s) != 1) return 0;
    n = (int)strlen(s);
    place(0);
    printf("%d\n", ways);
    fwrite(out, 1, out_len, stdout);
    return 0;
}
