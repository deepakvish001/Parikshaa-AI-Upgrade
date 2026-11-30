#include <stdio.h>
#include <ctype.h>

/* One line, at most 5 * 10^5 characters, and the position parse_bag moves forward. */
static char s[500005];
static int pos;

/* Reads the bag that starts at s[pos] (an opening bracket) and returns its total pay.
   The pay can reach about 1.7 * 10^11, so it is long long. The depth is at most 2000 frames. */
long long parse_bag(int depth) {
    pos++; /* skip "(" */
    long long weight = 0;
    while (isdigit((unsigned char)s[pos])) {
        weight = weight * 10 + (s[pos] - '0');
        pos++;
    }
    long long pay = weight * depth;
    /* Leap of faith: parse_bag reads one whole inner bag and returns its pay. */
    while (s[pos] == '(') pay += parse_bag(depth + 1);
    pos++; /* skip ")" */
    return pay;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        scanf("%500004s", s);
        pos = 0;
        printf("%lld\n", parse_bag(1));
    }
    return 0;
}
