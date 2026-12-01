#include <stdio.h>

void solve(const int c[26]) {
    /* TODO: c[0..25] are the counts of the letters a..z. Print a palindrome that uses
       exactly these letters, or -1 if there is none, then a newline. */
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int c[26];
        for (int i = 0; i < 26; i++) scanf("%d", &c[i]);
        solve(c);
    }
    return 0;
}
