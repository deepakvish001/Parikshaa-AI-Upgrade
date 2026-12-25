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
    /* TODO: your code here */
    out[0] = '\0';
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
