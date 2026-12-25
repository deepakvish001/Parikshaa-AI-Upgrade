#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* add your own data */

void stand_init(int s, int k, int w, const int* stops) {
    /* TODO: your code here */
}

/* Each function writes the answer line of its command into out. */
void book(long long t, int start, int end, char* out) {
    /* TODO: your code here */
    strcpy(out, "");
}

void where_is(long long t, int a, char* out) {
    /* TODO: your code here */
    strcpy(out, "");
}

void earn(int a, char* out) {
    /* TODO: your code here */
    strcpy(out, "");
}

int main(void) {
    int s, k, w, q, stops[105];
    if (scanf("%d %d %d %d", &s, &k, &w, &q) != 4) return 0;
    for (int i = 0; i < k; i++) scanf("%d", &stops[i]);
    stand_init(s, k, w, stops);
    while (q--) {
        char command[8], out[100];
        long long t;
        int start, end, a;
        out[0] = 0;
        scanf("%7s", command);
        if (command[0] == 'B') {
            scanf("%lld %d %d", &t, &start, &end);
            book(t, start, end, out);
        } else if (command[0] == 'W') {
            scanf("%lld %d", &t, &a);
            where_is(t, a, out);
        } else {
            scanf("%d", &a);
            earn(a, out);
        }
        puts(out);
    }
    return 0;
}
