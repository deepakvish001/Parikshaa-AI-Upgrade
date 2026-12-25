#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const char* ONES[] = {"", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten",
    "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"};
static const char* TENS[] = {"", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"};

static void add_word(char* out, const char* w) {
    if (out[0] != '\0') strcat(out, " ");
    strcat(out, w);
}

/* Writes the English words for 0 <= x <= 999999999999 into out (512 bytes). */
void number_in_words(long long x, char* out) {
    out[0] = '\0';
    if (x == 0) {
        strcpy(out, "Zero");
        return;
    }
    const long long values[] = {1000000000LL, 1000000LL, 1000LL, 1LL};
    const char* names[] = {"Billion", "Million", "Thousand", ""};
    for (int k = 0; k < 4; k++) {
        int group = (int)(x / values[k] % 1000);
        if (group == 0) continue;
        if (group >= 100) {
            add_word(out, ONES[group / 100]);
            add_word(out, "Hundred");
        }
        int rest = group % 100;
        if (rest >= 20) {
            add_word(out, TENS[rest / 10]);
            rest %= 10;
        }
        if (rest) add_word(out, ONES[rest]);
        if (k < 3) add_word(out, names[k]);
    }
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char out[512];
    while (q--) {
        long long x;
        if (scanf("%lld", &x) != 1) return 0;
        number_in_words(x, out);
        puts(out);
    }
    return 0;
}
