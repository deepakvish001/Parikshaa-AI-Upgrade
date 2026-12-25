#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* writes the k-th token into out (64 bytes are enough) */
void token_number(int b, int d, long long k, char* out) {
    int works[10], count_works = 0, length = 0;
    char back[64];
    for (int x = 0; x < b; x++)
        if (x != d) works[count_works++] = x;
    while (k > 0) {
        if (d == 0) k--;
        back[length++] = (char)('0' + works[k % (b - 1)]);
        k /= b - 1;
    }
    for (int i = 0; i < length; i++) out[i] = back[length - 1 - i];
    out[length] = '\0';
}

int main(void) {
    int b, d;
    long long k;
    if (scanf("%d %d %lld", &b, &d, &k) != 3) return 0;
    char out[64];
    token_number(b, d, k, out);
    puts(out);
    return 0;
}
