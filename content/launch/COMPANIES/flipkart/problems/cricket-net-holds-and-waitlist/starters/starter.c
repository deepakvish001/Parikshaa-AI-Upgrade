#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no classes: the academy is this state and the functions below; each writes its reply into out. */
// TODO: your state here

static void academy_init(int c, long long h) {
    (void)c; (void)h;
}

static void academy_book(long long t, int x, int pr, char *out) {
    out[0] = '\0';
}

static void academy_pay(long long t, int x, char *out) {
    out[0] = '\0';
}

static void academy_cancel(long long t, int x, char *out) {
    out[0] = '\0';
}

static void academy_status(long long t, int x, char *out) {
    out[0] = '\0';
}

static void academy_report(long long t, char *out) {
    out[0] = '\0';
}

int main(void) {
    int c, q, x, pr;
    long long h, t;
    char cmd[16], out[64];
    if (scanf("%d %lld %d", &c, &h, &q) != 3) return 0;
    academy_init(c, h);
    while (q--) {
        x = 0;
        if (scanf("%15s %lld", cmd, &t) != 2) return 0;
        if (strcmp(cmd, "REPORT") && scanf("%d", &x) != 1) return 0;
        if (!strcmp(cmd, "BOOK")) { if (scanf("%d", &pr) != 1) return 0; academy_book(t, x, pr, out); }
        else if (!strcmp(cmd, "PAY")) academy_pay(t, x, out);
        else if (!strcmp(cmd, "CANCEL")) academy_cancel(t, x, out);
        else if (!strcmp(cmd, "STATUS")) academy_status(t, x, out);
        else academy_report(t, out);
        puts(out);
    }
    return 0;
}
