#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int unused; /* TODO: add your fields */
} DutyList;

void duty_init(DutyList* duty, const char* names, int k) {
    /* TODO: your code here */
}

int duty_has_next(const DutyList* duty) {
    /* TODO: your code here */
    return 0;
}

/* Write the next team, or "-", into out (room for 27 characters). */
void duty_next(DutyList* duty, char* out) {
    /* TODO: your code here */
    strcpy(out, "-");
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
