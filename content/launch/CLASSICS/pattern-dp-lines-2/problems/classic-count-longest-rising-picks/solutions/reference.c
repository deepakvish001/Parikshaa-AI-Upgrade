#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int count_charts(int n, const int* marks) {
    const int mod = 1000000007;
    int* length = (int*)malloc(n * sizeof(int));
    int* ways = (int*)malloc(n * sizeof(int));
    int longest = 0;
    for (int i = 0; i < n; i++) {
        length[i] = 1;
        ways[i] = 1;
        for (int j = 0; j < i; j++) {
            if (marks[j] >= marks[i]) continue;
            int reach = length[j] + 1;
            if (reach > length[i]) {
                length[i] = reach;
                ways[i] = ways[j];
            } else if (reach == length[i]) {
                ways[i] = (ways[i] + ways[j]) % mod;
            }
        }
        if (length[i] > longest) longest = length[i];
    }
    int answer = 0;
    for (int i = 0; i < n; i++)
        if (length[i] == longest) answer = (answer + ways[i]) % mod;
    free(length);
    free(ways);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* marks = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &marks[i]);
    printf("%d\n", count_charts(n, marks));
    free(marks);
    return 0;
}
