#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write into out the label d places after s, or "NONE". */
void move_label(int k, const char* s, long long d, char* out) {
    long long place = 0;
    for (int i = 0; s[i]; i++) place = place * k + (s[i] - 'A') + 1;
    place += d;
    if (place < 1) {
        strcpy(out, "NONE");
        return;
    }
    char back[64];
    int n = 0;
    while (place > 0) {
        place -= 1;
        back[n++] = (char)('A' + place % k);
        place /= k;
    }
    for (int i = 0; i < n; i++) out[i] = back[n - 1 - i];
    out[n] = 0;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        int k;
        long long d;
        char s[64], out[64];
        if (scanf("%d %63s %lld", &k, s, &d) != 3) return 0;
        move_label(k, s, d, out);
        puts(out);
    }
    return 0;
}
