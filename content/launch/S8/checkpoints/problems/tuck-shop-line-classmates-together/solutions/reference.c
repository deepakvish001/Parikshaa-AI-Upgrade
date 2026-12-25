#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* The line: student numbers and class numbers go from 1 to 100000. */
static int ahead[100001], behind[100001], class_of[100001], tail_of[100001];
static int head_s = 0, last_s = 0;

void join_line(int s, int c) {
    if (class_of[s]) return;
    int a = tail_of[c] ? tail_of[c] : last_s;
    int b = a ? behind[a] : head_s;
    ahead[s] = a; behind[s] = b; class_of[s] = c;
    if (a) behind[a] = s; else head_s = s;
    if (b) ahead[b] = s; else last_s = s;
    tail_of[c] = s;
}

void leave_line(int s) {
    int c = class_of[s];
    if (!c) return;
    int a = ahead[s], b = behind[s];
    if (tail_of[c] == s) tail_of[c] = a && class_of[a] == c ? a : 0;
    if (a) behind[a] = b; else head_s = b;
    if (b) ahead[b] = a; else last_s = a;
    class_of[s] = 0;
}

int serve_line(void) {
    int s = head_s;
    if (!s) return -1;
    leave_line(s);
    return s;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        char op;
        int s, c;
        scanf(" %c", &op);
        if (op == 'J') {
            scanf("%d %d", &s, &c);
            join_line(s, c);
        } else if (op == 'L') {
            scanf("%d", &s);
            leave_line(s);
        } else {
            printf("%d\n", serve_line());
        }
    }
    return 0;
}
