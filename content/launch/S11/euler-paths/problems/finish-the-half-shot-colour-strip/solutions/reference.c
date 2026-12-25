#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the smallest finished strip that begins with shot, or "-1". */
char* finish_strip(int k, int L, const char* shot) {
    int total = 1;
    for (int i = 0; i < L; i++) total *= k;
    int nodes = total / k;
    char* used = (char*)calloc(total, 1);
    long long code = 0;
    int len = strlen(shot);
    for (int i = 0; i < len; i++) {
        code = (code * k + (shot[i] - '0')) % total;
        if (i >= L - 1) {
            if (used[code]) return "-1";
            used[code] = 1;
        }
    }
    int left = total - (len - L + 1);
    int* pointer = (int*)calloc(nodes, sizeof(int));
    int* at = (int*)malloc((total + 2) * sizeof(int));
    int* via = (int*)malloc((total + 2) * sizeof(int));
    char* digits = (char*)malloc(total + 2);
    int top = 1, done = 0;
    at[0] = (int)(code % nodes);
    via[0] = -1;
    while (top > 0) {
        int node = at[top - 1];
        int d = pointer[node];
        int base = node * k;
        while (d < k && used[base + d]) d++;
        if (d < k) {
            pointer[node] = d + 1;
            used[base + d] = 1;
            at[top] = (base + d) % nodes;
            via[top++] = d;
        } else {
            top--;
            if (via[top] >= 0) digits[done++] = (char)('0' + via[top]);
        }
    }
    if (done != left) return "-1";
    char* out = (char*)malloc(len + done + 1);
    memcpy(out, shot, len);
    for (int i = 0; i < done; i++) out[len + i] = digits[done - 1 - i];
    out[len + done] = 0;
    return out;
}

int main(void) {
    int k, L;
    static char shot[100100];
    if (scanf("%d %d %100050s", &k, &L, shot) != 3) return 0;
    printf("%s\n", finish_strip(k, L, shot));
    return 0;
}
