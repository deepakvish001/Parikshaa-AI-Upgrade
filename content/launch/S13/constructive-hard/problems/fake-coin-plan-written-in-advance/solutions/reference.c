#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int width, coins, made;
static signed char* out_side;

/* the next coin gets this row of numbers (1 left, -1 right, 0 aside) */
static void give(const int* row) {
    made++;
    for (int c = 0; c < width; c++) {
        out_side[c * (coins + 1) + made] = (signed char)row[c];
        out_side[c * (coins + 1)] -= (signed char)row[c];
    }
}

/* Return -1 if no plan works, else the number w of weighings (at most 10). side is all 0 at the start.
   Set side[c * (n + 1) + i] to 1 if coin i is on the left pan of weighing c, -1 on the right. */
int plan_weighings(int n, int g, signed char* side) {
    if (n == 2 && g == 0) return -1;
    int w = 0, first = 0, second = 0, groups = n / 3, row[12];
    for (int power = 1; (power + 2 * g - 1) / 2 < n && n > 1; power *= 3) w++;
    width = w;
    coins = n;
    made = 0;
    out_side = side;
    if (n % 3 == 2 && g == 0) {
        static const int special[4][3] = {{1, 1, -1}, {0, 0, -1}, {0, -1, 1}, {-1, 0, 1}};
        for (int i = 0; i < 4; i++) {
            for (int c = 0; c < w; c++) row[c] = special[i][c < 2 ? c : 2];
            give(row);
        }
        groups--;
        int power = 1;
        for (int i = 0; i < w - 2; i++) power *= 3;
        first = (power - 1) / 2;
        second = power + 2 * first;
    }
    for (int code = 1; groups > 0; code++) {
        int lead = 0;
        row[0] = 0;
        for (int c = w - 1, x = code; c >= 1; c--, x /= 3) {
            row[c] = x % 3 == 2 ? -1 : x % 3;
            if (row[c]) lead = row[c];
        }
        if (lead == -1 || code == first || code == second) continue;
        for (int turn = 0; turn < 3; turn++) {
            give(row);
            for (int c = 0; c < w; c++) row[c] = row[c] == 1 ? -1 : row[c] + 1;
        }
        groups--;
    }
    if (n % 3) made++;
    if (n % 3 == 2 && g) {
        for (int c = 0; c < w; c++) row[c] = 1;
        give(row);
    }
    return w;
}

int main(void) {
    int n, g;
    if (scanf("%d %d", &n, &g) != 2) return 0;
    signed char* side = (signed char*)calloc((size_t)(n + 1) * 12, 1);
    int w = plan_weighings(n, g, side);
    printf("%d\n", w);
    for (int c = 0; c < w; c++) {
        const signed char* s = side + c * (n + 1);
        int used = 0;
        for (int i = 0; i <= n; i++) used += s[i] == 1;
        printf("%d\n", used);
        for (int want = 1; want >= -1; want -= 2) {
            for (int i = 0; i <= n; i++)
                if (s[i] == want) printf("%d ", i);
            printf("\n");
        }
    }
    free(side);
    return 0;
}
