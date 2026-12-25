#include <stdio.h>

int today_plates = 0;

int serve(int plates) {
    static int last = 100;
    if (plates <= 0) return -1;
    if (today_plates == 0) last = 100;
    today_plates += plates;
    last++;
    return last;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        int kind, p;
        if (scanf("%d", &kind) != 1) break;
        if (kind == 1) {
            if (scanf("%d", &p) != 1) break;
            printf("%d\n", serve(p));
        } else {
            printf("%d\n", today_plates);
            today_plates = 0;
        }
    }
    return 0;
}
