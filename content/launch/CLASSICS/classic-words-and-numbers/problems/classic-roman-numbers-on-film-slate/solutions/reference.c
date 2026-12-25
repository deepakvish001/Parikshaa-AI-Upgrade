#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int worth(char letter) {
    switch (letter) {
        case 'I': return 1;
        case 'V': return 5;
        case 'X': return 10;
        case 'L': return 50;
        case 'C': return 100;
        case 'D': return 500;
        default: return 1000;
    }
}

/* A number becomes a numeral and a numeral becomes a number, written into out. */
void convert(const char* token, char* out) {
    if (token[0] >= '0' && token[0] <= '9') {
        int left = atoi(token);
        const int value[] = {1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1};
        const char* letters[] = {"M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"};
        out[0] = '\0';
        for (int k = 0; k < 13; k++) {
            while (left >= value[k]) {
                strcat(out, letters[k]);
                left -= value[k];
            }
        }
        return;
    }
    int total = 0;
    for (int i = 0; token[i] != '\0'; i++) {
        if (token[i + 1] != '\0' && worth(token[i]) < worth(token[i + 1])) total -= worth(token[i]);
        else total += worth(token[i]);
    }
    sprintf(out, "%d", total);
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        char token[32], out[32];
        if (scanf("%31s", token) != 1) return 0;
        convert(token, out);
        puts(out);
    }
    return 0;
}
