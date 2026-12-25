#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void game_results(int k, int m, char** words, int q, char** openings, char results[][16]) {
    /* TODO: your code here */
    for (int i = 0; i < q; i++) strcpy(results[i], "FOREVER");
}

static char buffer[100005];

static char** read_strings(int count) {
    char** out = (char**)malloc(count * sizeof(char*));
    for (int i = 0; i < count; i++) {
        if (scanf("%100000s", buffer) != 1) exit(0);
        out[i] = (char*)malloc(strlen(buffer) + 1);
        strcpy(out[i], buffer);
    }
    return out;
}

static char results[10005][16];

int main(void) {
    /* read the input, solve, print */
    return 0;
}
