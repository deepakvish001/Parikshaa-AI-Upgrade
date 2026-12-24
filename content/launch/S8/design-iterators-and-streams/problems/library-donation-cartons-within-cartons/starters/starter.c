#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* rows[j] holds sizes[j] things of carton j; index 0 is not used. */
typedef struct { int unused; } Reader;
Reader* reader_new(int m, int** rows, const int* sizes) { return NULL; }
int reader_has_next(Reader* r) { return 0; }
int reader_next(Reader* r) { return 0; }
int reader_skip(Reader* r) { return 0; }

int main(void) {
    /* read the input, solve, print */
    return 0;
}
