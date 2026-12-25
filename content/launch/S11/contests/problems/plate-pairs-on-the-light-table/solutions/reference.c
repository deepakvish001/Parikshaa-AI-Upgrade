#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the winner and writes the number of plates left. */
const char* plate_game(const char* s, int* left) {
    char* stack = (char*)malloc(strlen(s) + 1);
    int top = 0, moves = 0;
    for (int i = 0; s[i]; i++) {
        if (top > 0 && stack[top - 1] == s[i]) {
            top--;
            moves++;
        } else {
            stack[top++] = s[i];
        }
    }
    free(stack);
    *left = top;
    return moves % 2 ? "Tara" : "Kabir";
}

int main(void) {
    static char s[200005];
    if (scanf("%200000s", s) != 1) return 0;
    int left;
    const char* winner = plate_game(s, &left);
    printf("%s %d\n", winner, left);
    return 0;
}
