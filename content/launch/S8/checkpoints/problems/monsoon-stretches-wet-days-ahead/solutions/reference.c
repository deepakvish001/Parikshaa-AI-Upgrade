#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long wet_stretches(int n, const char* diary) {
    int* seen = (int*)calloc(2 * n + 1, sizeof(int));
    int total = n;
    seen[total] = 1;
    long long below = 0, answer = 0;
    for (int i = 0; i < n; i++) {
        if (diary[i] == 'R') {
            below += seen[total];
            total++;
        } else {
            total--;
            below -= seen[total];
        }
        answer += below;
        seen[total]++;
    }
    free(seen);
    return answer;
}

int main(void) {
    static char diary[200005];
    int n;
    if (scanf("%d %200000s", &n, diary) != 2) return 0;
    printf("%lld\n", wet_stretches(n, diary));
    return 0;
}
