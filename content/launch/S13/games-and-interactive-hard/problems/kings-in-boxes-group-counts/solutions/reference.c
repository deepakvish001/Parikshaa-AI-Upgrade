#include <stdio.h>
#include <stdlib.h>
#include <string.h>

char hidden[1100];
int boxes, asked_;

int ask(const int* group, int size) {
    char seen[1100] = {0};
    int kings = 0;
    if (++asked_ > 256) {
        printf("Too many questions\n");
        exit(0);
    }
    for (int i = 0; i < size; i++) {
        if (!seen[group[i]] && hidden[group[i] - 1] == '1') kings++;
        seen[group[i]] = 1;
    }
    return kings;
}

char plan[256][1100], bigger[256][1100]; /* plan[i][b] is 1 if question i asks for box b + 1 */

/* writes the kings of a plan with t questions to out and returns how many boxes it has */
int decode(const int* replies, int t, char* out) {
    if (t == 1) {
        out[0] = '0' + replies[0];
        return 1;
    }
    int half = t / 2, second = replies[1], extras = 0;
    int x[128], y[128];
    char extra[128];
    y[0] = second;
    for (int i = 1; i < half; i++) {
        int rest = replies[2 * i] + replies[2 * i + 1] - second;
        extra[i - 1] = '0' + rest % 2;
        extras += rest % 2;
        x[i] = rest / 2;
        y[i] = replies[2 * i] - rest / 2 - rest % 2;
    }
    x[0] = replies[0] - second - extras;
    int size = decode(x, half, out);
    size += decode(y, half, out + size);
    memcpy(out + size, extra, half - 1);
    return size + half - 1;
}

/* Fill kings[0..n-1] with '1' or '0'. Call ask(group, size) at most 256 times. */
void find_kings(int n, char* kings) {
    int size = 1, rows = 1;
    plan[0][0] = 1;
    while (size < n) {
        memset(bigger, 0, sizeof(bigger));
        for (int i = 0; i < rows; i++) {
            char *first = bigger[2 * i], *other = bigger[2 * i + 1];
            for (int b = 0; b < size; b++) {
                if (i == 0) {
                    first[b] = first[b + size] = other[b + size] = 1;
                } else {
                    first[b] = first[b + size] = other[b] = plan[i][b];
                    other[b + size] = !plan[i][b];
                }
            }
            if (i > 0) first[2 * size + i - 1] = bigger[0][2 * size + i - 1] = 1;
        }
        size = 2 * size + rows - 1;
        rows *= 2;
        memcpy(plan, bigger, sizeof(plan));
    }
    int replies[256], group[1100];
    char all[1100];
    for (int i = 0; i < rows; i++) {
        int k = 0;
        for (int b = 0; b < n; b++)
            if (plan[i][b]) group[k++] = b + 1;
        replies[i] = ask(group, k);
    }
    decode(replies, rows, all);
    memcpy(kings, all, n);
}

int main(void) {
    char kings[1100] = {0};
    if (scanf("%d %1050s", &boxes, hidden) != 2) return 0;
    find_kings(boxes, kings);
    kings[boxes] = 0;
    printf("%s\n", kings);
    return 0;
}
