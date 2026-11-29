#include <stdio.h>
#include <string.h>

/* If the letters of w can be rearranged into a palindrome, write the smallest such palindrome
   in dictionary order into p and return 1. If they cannot, write "" into p and return 0. */
int smallest_palindrome(const char *w, char *p) {
    /* TODO: your code here */
    p[0] = '\0';
    return 0;
}

int main(void) {
    static char w[500005], p[500005];
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        if (scanf("%500004s", w) != 1) break;
        if (smallest_palindrome(w, p)) printf("YES %s\n", p);
        else printf("NO\n");
    }
    return 0;
}
