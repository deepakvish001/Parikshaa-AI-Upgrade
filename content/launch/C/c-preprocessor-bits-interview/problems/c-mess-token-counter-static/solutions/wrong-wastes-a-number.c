#include <stdio.h>

int today_plates = 0;

int serve(int plates) {
    static int last = 100;
    last++;
    if (plates <= 0) return -1;
    today_plates += plates;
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
