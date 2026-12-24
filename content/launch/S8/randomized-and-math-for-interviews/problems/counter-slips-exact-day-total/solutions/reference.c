#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Each amount is text like "48.75". Write the total, in the same form, into out. */
void day_total(int n, char** amounts, char* out) {
    int* column = (int*)calloc(200100, sizeof(int));
    int width = 0;
    for (int k = 0; k < n; k++) {
        int place = 0;
        for (int i = (int)strlen(amounts[k]) - 1; i >= 0; i--) {
            if (amounts[k][i] == '.') continue;
            column[place++] += amounts[k][i] - '0';
        }
        if (place > width) width = place;
    }
    char* digits = (char*)malloc(200200);
    int len = 0, carry = 0;
    for (int place = 0; place < width || carry > 0; place++) {
        int value = carry + (place < width ? column[place] : 0);
        digits[len++] = (char)('0' + value % 10);
        carry = value / 10;
    }
    while (len > 3 && digits[len - 1] == '0') len--;
    int at = 0;
    for (int i = len - 1; i >= 0; i--) {
        out[at++] = digits[i];
        if (i == 2) out[at++] = '.';
    }
    out[at] = 0;
    free(column);
    free(digits);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char** amounts = (char**)malloc(n * sizeof(char*));
    static char buffer[100100];
    for (int i = 0; i < n; i++) {
        if (scanf("%100050s", buffer) != 1) return 0;
        amounts[i] = (char*)malloc(strlen(buffer) + 1);
        strcpy(amounts[i], buffer);
    }
    static char out[200300];
    day_total(n, amounts, out);
    printf("%s\n", out);
    return 0;
}
