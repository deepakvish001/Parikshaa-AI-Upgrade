#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* n is a string of digits. Writes the largest number not above n with digits that never fall into out. */
void rising_ticket(const char* n, char* out) {
    char d[32];
    strcpy(d, n);
    int length = (int)strlen(d), cut = length;
    for (int i = length - 1; i > 0; i--) {
        if (d[i - 1] > d[i]) {
            d[i - 1]--;
            cut = i;
        }
    }
    for (int i = cut; i < length; i++) d[i] = '9';
    int start = 0;
    while (d[start] == '0') start++;
    strcpy(out, d + start);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        char n[32], out[32];
        if (scanf("%31s", n) != 1) return 0;
        rising_ticket(n, out);
        puts(out);
    }
    return 0;
}
