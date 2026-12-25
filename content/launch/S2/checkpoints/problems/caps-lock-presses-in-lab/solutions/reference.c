#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int caps_presses(const char* word) {
    int on = 0, presses = 0;
    for (int i = 0; word[i] != '\0'; i++) {
        int need = (word[i] >= 'A' && word[i] <= 'Z') ? 1 : 0;
        if (need != on) {
            presses++;
            on = need;
        }
    }
    return presses;
}

int main(void) {
    static char word[100005];
    if (scanf("%100000s", word) != 1) return 0;
    printf("%d\n", caps_presses(word));
    return 0;
}
