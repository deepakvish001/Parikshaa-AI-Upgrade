#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Change the n letters of chars in place and return the new length. */
int squash(char* chars, int n) {
    int write = 0;
    int read = 0;
    while (read < n) {
        int end = read;
        while (end < n && chars[end] == chars[read]) end++;
        int run = end - read;
        chars[write] = chars[read];
        write++;
        if (run > 1) {
            char digits[12];
            int count = sprintf(digits, "%d", run);
            for (int i = 0; i < count; i++) chars[write++] = digits[i];
        }
        read = end;
    }
    return write;
}

int main(void) {
    static char chars[100005];
    if (scanf("%100000s", chars) != 1) return 0;
    int length = squash(chars, (int)strlen(chars));
    chars[length] = '\0';
    printf("%d\n%s\n", length, chars);
    return 0;
}
