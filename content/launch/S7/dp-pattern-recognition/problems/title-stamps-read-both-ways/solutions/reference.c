#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int print_cost(const char* s, int a, int b) {
    static int longest[3001], same[3002], mirror[3002], cost[3002];
    int n = (int)strlen(s);
    for (int i = n - 1; i >= 0; i--) {
        for (int k = 0; k < i; k++) {
            same[k] = s[i] == s[k] ? same[k + 1] + 1 : 0;
            int len = same[k] < i - k ? same[k] : i - k;
            if (len > longest[i]) longest[i] = len;
        }
        for (int e = i; e >= 0; e--) {
            mirror[e] = s[i] == s[e] ? (e > 0 ? mirror[e - 1] : 0) + 1 : 0;
            int len = mirror[e] < e + 1 ? mirror[e] : e + 1;
            if (e < i && len > longest[i]) longest[i] = len;
        }
        same[i] = same[i + 1] + 1;
    }
    int start = 0;
    for (int end = 1; end <= n; end++) {
        while (start < end && start + longest[start] < end) start++;
        int best = cost[end - 1] + a;
        if (start < end && cost[start] + b < best) best = cost[start] + b;
        cost[end] = best;
    }
    return cost[n];
}

int main(void) {
    static char s[3002];
    int a, b;
    if (scanf("%3000s %d %d", s, &a, &b) != 3) return 0;
    printf("%d\n", print_cost(s, a, b));
    return 0;
}
