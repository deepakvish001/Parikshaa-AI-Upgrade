#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* s[i] is the substitute of product i (1..n); stock[i] is '1' or '0'. Writes the answers into answer[1..n]. */
void final_item(int n, const int* s, const char* stock, int* answer) {
    int* place = (int*)malloc((n + 1) * sizeof(int));
    int* path = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) place[i] = -1, answer[i] = 0;
    for (int start = 1; start <= n; start++) {
        int len = 0;
        int x = start;
        while (!answer[x] && stock[x] == '0' && place[x] < 0) {
            place[x] = len;
            path[len++] = x;
            x = s[x];
        }
        int found;
        if (answer[x]) {
            found = answer[x];
        } else if (stock[x] == '1') {
            found = answer[x] = x;
        } else {
            found = -(len - place[x]);
        }
        for (int i = 0; i < len; i++) answer[path[i]] = found;
    }
    free(place), free(path);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* s = (int*)calloc(n + 1, sizeof(int));
    int* answer = (int*)calloc(n + 1, sizeof(int));
    char* stock = (char*)calloc(n + 3, 1);
    for (int i = 1; i <= n; i++) scanf("%d", &s[i]);
    stock[0] = '0';
    scanf("%s", stock + 1);
    final_item(n, s, stock, answer);
    for (int i = 1; i <= n; i++) printf(i > 1 ? " %d" : "%d", answer[i]);
    printf("\n");
    free(s), free(answer), free(stock);
    return 0;
}
