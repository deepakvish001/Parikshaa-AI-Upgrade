#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* One number for each group: 1 for A, 2 for B, 4 for +. Returns how many groups. */
static int codes(const char* text, int* out) {
    int value = 0, n = 0;
    for (const char* p = text; *p; p++) {
        if (*p == 'A') value |= 1;
        else if (*p == 'B') value |= 2;
        else if (*p == '+' || *p == '-') {
            out[n++] = value | (*p == '+' ? 4 : 0);
            value = 0;
        }
    }
    return n;
}

/* Returns the patients served and writes the position of the first bag left (or 0). */
int serve_line(const char* bags, const char* patients, int* first_left) {
    static int have[300005], want[300005], stock[8][100005];
    int size[8] = {0}, head[8] = {0};
    int n = codes(bags, have), m = codes(patients, want);
    for (int i = 0; i < n; i++) stock[have[i]][size[have[i]]++] = i + 1;
    int served = 0;
    for (int j = 0; j < m; j++) {
        int best = 1000000000, pick = -1;
        for (int g = 0; g < 8; g++)
            if ((g & ~want[j]) == 0 && head[g] < size[g] && stock[g][head[g]] < best) {
                best = stock[g][head[g]];
                pick = g;
            }
        if (pick >= 0) {
            head[pick]++;
            served++;
        }
    }
    int first = 0;
    for (int g = 0; g < 8; g++)
        if (head[g] < size[g] && (first == 0 || stock[g][head[g]] < first)) first = stock[g][head[g]];
    *first_left = first;
    return served;
}

int main(void) {
    static char bags[300005], patients[300005];
    if (scanf("%300004s %300004s", bags, patients) != 2) return 0;
    int first;
    int served = serve_line(bags, patients, &first);
    printf("%d %d\n", served, first);
    return 0;
}
