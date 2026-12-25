#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parent[1000001];
static int spf[1000001];
static int players[1000001];

static int root(int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

int largest_group(int n, const int* numbers) {
    int top = 1;
    for (int i = 0; i < n; i++)
        if (numbers[i] > top) top = numbers[i];
    for (int i = 0; i <= top; i++) parent[i] = i;
    for (int i = 2; i <= top; i++)
        if (spf[i] == 0)
            for (int j = i; j <= top; j += i)
                if (spf[j] == 0) spf[j] = i;
    for (int i = 0; i < n; i++) {
        int x = numbers[i], rest = x;
        while (rest > 1) {
            int p = spf[rest];
            int a = root(p);
            parent[a] = root(spf[x]);
            while (rest % p == 0) rest /= p;
        }
    }
    int best = 1;
    for (int i = 0; i < n; i++) {
        if (numbers[i] > 1) {
            int head = root(spf[numbers[i]]);
            players[head]++;
            if (players[head] > best) best = players[head];
        }
    }
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* numbers = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++)
        if (scanf("%d", &numbers[i]) != 1) return 0;
    printf("%d\n", largest_group(n, numbers));
    free(numbers);
    return 0;
}
