#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define CELLS (701 * 701)
static int f[CELLS], here[CELLS], ahead[2 * CELLS];
static char seen[CELLS];
static int is_letter(char c) { return c >= 'a' && c <= 'z'; }
/* writes the code into word and returns its length, or -1 when there is none */
int common_word(const char* p, const char* q, char* word) {
    int n = strlen(p), m = strlen(q), w = m + 1;
    const int big = 1000000000;
    for (int i = n; i >= 0; i--) {
        char a = p[i];
        for (int j = m; j >= 0; j--) {
            char b = q[j];
            int k = i * w + j;
            int best = (i == n && j == m) ? 0 : big;
            if (a == '*') {
                if (f[k + w] < best) best = f[k + w];
                if (b && b != '*' && f[k + 1] + 1 < best) best = f[k + 1] + 1;
            }
            if (b == '*') {
                if (f[k + 1] < best) best = f[k + 1];
                if (a && a != '*' && f[k + w] + 1 < best) best = f[k + w] + 1;
            }
            if (a && b && a != '*' && b != '*' && (a == b || a == '?' || b == '?') && f[k + w + 1] + 1 < best)
                best = f[k + w + 1] + 1;
            f[k] = best;
        }
    }
    word[0] = 0;
    if (f[0] >= big) return -1;
    int length = f[0], count = 1;
    here[0] = 0;
    seen[0] = 1;
    for (int left = length; left > 0; left--) {
        char letter = '{';
        int found = 0;
        for (int t = 0; t < count; t++) {
            int k = here[t], i = k / w, j = k % w;
            char a = p[i], b = q[j];
            if (a == '*' && f[k + w] == left && !seen[k + w]) seen[k + w] = 1, here[count++] = k + w;
            if (b == '*' && f[k + 1] == left && !seen[k + 1]) seen[k + 1] = 1, here[count++] = k + 1;
            if (!a || !b || (a == '*' && b == '*')) continue;
            if (is_letter(a) && is_letter(b) && a != b) continue;
            char x = is_letter(a) ? a : is_letter(b) ? b : 'a';
            int nxt = k + (a != '*') * w + (b != '*');
            if (f[nxt] != left - 1) continue;
            if (x < letter) letter = x, found = 0;
            if (x == letter) ahead[found++] = nxt;
        }
        word[length - left] = letter;
        count = 0;
        for (int t = 0; t < found; t++)
            if (!seen[ahead[t]]) seen[ahead[t]] = 1, here[count++] = ahead[t];
    }
    word[length] = 0;
    return length;
}

static char first[705], second[705], answer[1500];

int main(void) {
    if (scanf("%704s %704s", first, second) != 2) return 0;
    int length = common_word(first, second, answer);
    printf("%d\n", length);
    if (length > 0) printf("%s\n", answer);
    return 0;
}
