#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long best_bundle(int m, char** words, const int* fee) {
    int cap = 1;
    for (int i = 0; i < m; i++) cap += strlen(words[i]);
    int* go = (int*)calloc((size_t)26 * cap, sizeof(int));
    int* price = (int*)calloc(cap, sizeof(int));
    int* parent = (int*)calloc(cap, sizeof(int));
    int size = 1;
    for (int i = 0; i < m; i++) {
        int u = 0;
        for (const char* p = words[i]; *p; p++) {
            int slot = 26 * u + *p - 'a';
            if (!go[slot]) {
                parent[size] = u;
                go[slot] = size++;
            }
            u = go[slot];
        }
        price[u] = fee[i];
    }
    int* fail = (int*)calloc(size, sizeof(int));
    int* order = (int*)calloc(size, sizeof(int));
    long long* ending = (long long*)calloc(size, sizeof(long long));
    long long* inside = (long long*)calloc(size, sizeof(long long));
    long long answer = 0;
    int tail = 1;
    for (int at = 0; at < tail; at++) {
        int u = order[at];
        for (int c = 0; c < 26; c++) {
            int v = go[26 * u + c];
            if (v) {
                fail[v] = u ? go[26 * fail[u] + c] : 0;
                order[tail++] = v;
            } else if (u) {
                go[26 * u + c] = go[26 * fail[u] + c];
            }
        }
        if (u == 0) continue;
        int p = parent[u], f = fail[u];
        inside[u] = inside[p] > ending[f] ? inside[p] : ending[f];
        long long total = price[u] ? price[u] + inside[p] : 0;
        ending[u] = total > ending[f] ? total : ending[f];
        if (total > answer) answer = total;
    }
    return answer;
}

static char buffer[200005];

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    char** words = (char**)malloc(m * sizeof(char*));
    int* fee = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) {
        if (scanf("%200000s %d", buffer, &fee[i]) != 2) return 0;
        words[i] = (char*)malloc(strlen(buffer) + 1);
        strcpy(words[i], buffer);
    }
    printf("%lld\n", best_bundle(m, words, fee));
    return 0;
}
