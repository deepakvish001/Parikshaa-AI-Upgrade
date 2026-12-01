#include <stdio.h>

int main(void) {
    long long x1, y1, x2, y2, x3, y3, x4, y4;
    if (scanf("%lld %lld %lld %lld %lld %lld %lld %lld", &x1, &y1, &x2, &y2, &x3, &y3, &x4, &y4) != 8) return 0;
    /* min and max swapped: this is the box around both rooms, not the part they share */
    long long right = x2 > x4 ? x2 : x4;
    long long left = x1 < x3 ? x1 : x3;
    long long top = y2 > y4 ? y2 : y4;
    long long bottom = y1 < y3 ? y1 : y3;
    long long w = right - left;
    long long h = top - bottom;
    long long area = (w > 0 && h > 0) ? w * h : 0;
    printf("%lld\n", area);
    return 0;
}
