#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int id, time, at;
    char kind;
} Row;

static int byMember(const void* a, const void* b) {
    const Row* x = a;
    const Row* y = b;
    if (x->id != y->id) return x->id < y->id ? -1 : 1;
    return x->at - y->at;
}

/* kinds[i] is 'I' or 'O'. Returns the id (or 0) and writes the total minutes. */
int longest_reader(int n, const char* kinds, const int* times, const int* ids, int close, long long* minutes) {
    /* TODO: your code here */
    *minutes = 0;
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
