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
    /* TODO: your code here */
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
