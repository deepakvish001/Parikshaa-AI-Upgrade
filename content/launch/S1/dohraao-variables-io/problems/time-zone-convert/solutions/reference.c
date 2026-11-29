#include <stdio.h>

int main(void) {
    int hh, mm, d;
    if (scanf("%d %d %d", &hh, &mm, &d) != 3) return 0;
    int x = hh * 60 + mm + d;              /* minutes after IST midnight; can be below 0 or past 1439 */
    int y = ((x % 1440) + 1440) % 1440;    /* back into 0..1439, also when x is negative */
    printf("%02d:%02d\n", y / 60, y % 60);
    return 0;
}
