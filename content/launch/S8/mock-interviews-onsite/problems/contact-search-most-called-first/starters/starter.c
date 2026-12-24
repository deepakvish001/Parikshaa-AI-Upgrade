#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Handles one event. For 'F' it returns the suggestion or "-", for 'C' it returns NULL. */
const char* contact_event(char kind, const char* word) {
    /* TODO: your code here */
    return kind == 'F' ? "-" : NULL;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
