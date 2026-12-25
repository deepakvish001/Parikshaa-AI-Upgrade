#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write the number on token k into out (room for 80 characters). */
void kth_token(const char* keys, long long k, char* out) {
    long long d = (long long)strlen(keys);
    int shift = keys[0] == '0' ? 0 : 1;
    char back[80];
    int len = 0;
    while (k > 0) {
        k -= shift;
        back[len++] = keys[k % d];
        k /= d;
    }
    for (int i = 0; i < len; i++) out[i] = back[len - 1 - i];
    out[len] = '\0';
}

int main(void) {
    char keys[16], out[80];
    long long k;
    if (scanf("%15s %lld", keys, &k) != 2) return 0;
    kth_token(keys, k, out);
    puts(out);
    return 0;
}
