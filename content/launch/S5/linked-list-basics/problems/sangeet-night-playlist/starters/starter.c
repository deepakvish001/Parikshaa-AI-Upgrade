#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Keep the playlist as a linked list: an array pool (val[k], nxt[k], -1 = none) works well in C.
   Tip: a dummy node in front of the first song, and the node just before the current song. */

/* Put song x right after the current song (on an empty playlist, x becomes the only song). */
void add_after(int x) {
    /* TODO: your code here */
}

/* Remove the current song; the next song (or the first, after the last one) becomes current. */
void delete_current(void) {
    /* TODO: your code here */
}

/* The next song becomes current; after the last song comes the first one again. */
void move_next(void) {
    /* TODO: your code here */
}

/* The first song becomes current. */
void go_first(void) {
    /* TODO: your code here */
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
