#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Types the keys and writes the final message into out (a C string). The message is a stack
   of characters: keys only ever change its end. Each character is popped at most once. */
void type_message(const char *keys, char *out) {
    int size = 0;
    for (int i = 0; keys[i] != '\0'; i++) {
        char ch = keys[i];
        if (ch == '<') {
            if (size > 0) size--; /* backspace; on an empty message nothing happens */
        } else if (ch == '^') {
            /* Delete the last word: first the spaces at the end, then the letters back to a space. */
            while (size > 0 && out[size - 1] == '_') size--;
            while (size > 0 && out[size - 1] != '_') size--;
        } else {
            out[size++] = ch; /* a letter or a space */
        }
    }
    out[size] = '\0';
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static char keys[800005];
    static char text[800005];
    for (int i = 0; i < t; i++) {
        scanf("%800000s", keys);
        type_message(keys, text);
        puts(text[0] ? text : "EMPTY");
    }
    return 0;
}
