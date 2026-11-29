#include <stdio.h>

#define MAXV 1000000

static int rolls[100000];
static int cnt[MAXV + 1];

/* Return the first roll number (in scan order) that is scanned for the second time,
   or -1 if no roll number is scanned twice. */
int first_repeated(const int *rolls, int n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &rolls[i]);
    printf("%d\n", first_repeated(rolls, n));
    return 0;
}
