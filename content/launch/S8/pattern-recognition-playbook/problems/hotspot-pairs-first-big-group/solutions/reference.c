#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int lead(int* boss, int x) {
    while (boss[x] != x) {
        boss[x] = boss[boss[x]];
        x = boss[x];
    }
    return x;
}

/* links holds m pairs u, v. Returns the 1-based number of the first good link, or -1. */
int first_big(int n, int k, int m, const int* links) {
    int* boss = (int*)malloc((n + 1) * sizeof(int));
    int* people = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) {
        boss[i] = i;
        people[i] = 1;
    }
    int answer = -1;
    for (int i = 0; i < m && answer < 0; i++) {
        int a = lead(boss, links[2 * i]), b = lead(boss, links[2 * i + 1]);
        if (a != b) {
            if (people[a] < people[b]) {
                int t = a;
                a = b;
                b = t;
            }
            boss[b] = a;
            people[a] += people[b];
            if (people[a] >= k) answer = i + 1;
        }
    }
    free(boss);
    free(people);
    return answer;
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int* links = (int*)malloc(2 * m * sizeof(int));
    for (int i = 0; i < 2 * m; i++) scanf("%d", &links[i]);
    printf("%d\n", first_big(n, k, m, links));
    free(links);
    return 0;
}
