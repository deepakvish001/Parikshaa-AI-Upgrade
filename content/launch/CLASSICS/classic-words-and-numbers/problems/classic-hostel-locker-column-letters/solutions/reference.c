#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* A number becomes letters and letters become a number, written into out. */
void convert(const char* token, char* out) {
    if (token[0] >= '0' && token[0] <= '9') {
        long long left = atoll(token);
        char back[32];
        int size = 0;
        while (left > 0) {
            left--;
            back[size++] = (char)('A' + left % 26);
            left /= 26;
        }
        for (int i = 0; i < size; i++) out[i] = back[size - 1 - i];
        out[size] = '\0';
        return;
    }
    long long value = 0;
    for (int i = 0; token[i] != '\0'; i++) value = value * 26 + (token[i] - 'A' + 1);
    sprintf(out, "%lld", value);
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
