#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int smallest_tilt(const char* s) {
    int n = (int)strlen(s);
    int lo = 1, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        int low = 0, high = 0, ok = 1;
        for (int i = 0; i < n; i++) {
            low += s[i] == 'L' ? 1 : -1;
            high += s[i] == 'R' ? -1 : 1;
            if (low < -mid) low += 2;
            if (high > mid) high -= 2;
            if (low > high) {
                ok = 0;
                break;
            }
        }
        if (ok) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

int main(void) {
    static char s[100005];
    if (scanf("%100000s", s) != 1) return 0;
    printf("%d\n", smallest_tilt(s));
    return 0;
}
