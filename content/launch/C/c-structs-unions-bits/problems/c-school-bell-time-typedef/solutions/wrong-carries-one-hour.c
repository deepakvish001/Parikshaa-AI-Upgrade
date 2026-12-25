#include <stdio.h>

typedef struct {
    int hour;
    int minute;
} Time;

Time add_minutes(Time t, int m) {
    t.minute += m;
    if (t.minute >= 60) {
        t.minute -= 60;
        t.hour = (t.hour + 1) % 24;
    }
    return t;
}

int main(void) {
    Time start;
    int n;
    if (scanf("%d %d %d", &start.hour, &start.minute, &n) != 3) return 0;
    Time now = start;
    for (int i = 0; i < n; i++) {
        int len;
        if (scanf("%d", &len) != 1) return 0;
        now = add_minutes(now, len);
        printf("%02d:%02d\n", now.hour, now.minute);
    }
    printf("%02d:%02d %02d:%02d\n", start.hour, start.minute, now.hour, now.minute);
    return 0;
}
