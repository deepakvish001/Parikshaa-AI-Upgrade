#include <stdio.h>

int main(void) {
    int h, m;
    if (scanf("%d %d", &h, &m) != 2) return 0;   /* the 24-hour time is already read: h is the hour, m is the minute */

    /* yahan likho: find the 12-hour hour (h % 12, and 0 becomes 12), pick AM or PM, and print hh:mm AM/PM with 2 digits for hh and mm */

    return 0;
}
