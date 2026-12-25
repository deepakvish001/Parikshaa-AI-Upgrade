#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int left_count[26];
static char half[20];
static int total = 0;

static void fill(int depth, int size, char middle) {
    if (depth == size) {
        for (int i = 0; i < size; i++) putchar(half[i]);
        if (middle) putchar(middle);
        for (int i = size - 1; i >= 0; i--) putchar(half[i]);
        putchar('\n');
        total++;
        return;
    }
    for (int c = 0; c < 26; c++) {
        if (!left_count[c]) continue;
        left_count[c]--;
        half[depth] = (char)('a' + c);
        fill(depth + 1, size, middle);
        left_count[c]++;
    }
}

/* Print every different palindrome that uses all letters of s. Return how many. */
int list_palindromes(const char* s) {
    int n = (int)strlen(s), odd = 0;
    char middle = 0;
    for (int i = 0; i < n; i++) left_count[s[i] - 'a']++;
    for (int c = 0; c < 26; c++) {
        if (left_count[c] % 2) {
            odd++;
            middle = (char)('a' + c);
        }
        left_count[c] /= 2;
    }
    if (odd > 1) return 0;
    fill(0, n / 2, middle);
    return total;
}

int main(void) {
    char s[20];
    if (scanf("%19s", s) != 1) return 0;
    if (list_palindromes(s) == 0) printf("none\n");
    return 0;
}
