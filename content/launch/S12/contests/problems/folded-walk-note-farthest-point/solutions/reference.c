#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long x, y, times, peak[4];
} Frame;

/* note is the folded route. Write the largest distance, end x and end y into answer. */
void farthest(const char* note, long long* answer) {
    const int sx[4] = {1, 1, -1, -1}, sy[4] = {1, -1, 1, -1};
    Frame* stack = (Frame*)malloc((strlen(note) + 1) * sizeof(Frame));
    int depth = 0;
    long long x = 0, y = 0, count = 0, peak[4] = {0, 0, 0, 0};
    for (const char* p = note; *p; p++) {
        char ch = *p;
        if (ch >= '0' && ch <= '9') {
            count = count * 10 + (ch - '0');
            continue;
        }
        long long times = count ? count : 1;
        count = 0;
        if (ch == '(') {
            Frame* f = &stack[depth++];
            f->x = x, f->y = y, f->times = times;
            memcpy(f->peak, peak, sizeof peak);
            x = y = 0;
            memset(peak, 0, sizeof peak);
            continue;
        }
        long long dx, dy, inner[4];
        if (ch == ')') {
            Frame* f = &stack[--depth];
            dx = x, dy = y;
            memcpy(inner, peak, sizeof peak);
            x = f->x, y = f->y, times = f->times;
            memcpy(peak, f->peak, sizeof peak);
        } else {
            dx = (ch == 'E') - (ch == 'W');
            dy = (ch == 'N') - (ch == 'S');
            for (int i = 0; i < 4; i++) {
                long long v = sx[i] * dx + sy[i] * dy;
                inner[i] = v > 0 ? v : 0;
            }
        }
        for (int i = 0; i < 4; i++) {
            long long last = (times - 1) * (sx[i] * dx + sy[i] * dy);
            if (last < 0) last = 0;
            long long here = sx[i] * x + sy[i] * y + inner[i] + last;
            if (here > peak[i]) peak[i] = here;
        }
        x += times * dx;
        y += times * dy;
    }
    free(stack);
    answer[0] = peak[0];
    for (int i = 1; i < 4; i++) if (peak[i] > answer[0]) answer[0] = peak[i];
    answer[1] = x;
    answer[2] = y;
}

int main(void) {
    static char note[100005];
    if (scanf("%100004s", note) != 1) return 0;
    long long answer[3];
    farthest(note, answer);
    printf("%lld %lld %lld\n", answer[0], answer[1], answer[2]);
    return 0;
}
