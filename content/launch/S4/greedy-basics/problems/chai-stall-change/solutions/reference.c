#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int tens = 0, twenties = 0; /* a 50 is never useful as change */
    for (int i = 0; i < n; i++) {
        int note, ok;
        scanf("%d", &note);
        if (note == 10) {
            tens++;
            continue;
        }
        if (note == 20) {
            ok = tens >= 1;
            if (ok) {
                tens--;
                twenties++;
            }
        } else {
            /* Change of 40 with the biggest notes first. */
            int use20 = twenties < 2 ? twenties : 2;
            int need10 = (40 - 20 * use20) / 10;
            ok = tens >= need10;
            if (ok) {
                twenties -= use20;
                tens -= need10;
            }
        }
        if (!ok) {
            printf("%d\n", i + 1);
            return 0;
        }
    }
    printf("YES\n");
    return 0;
}
