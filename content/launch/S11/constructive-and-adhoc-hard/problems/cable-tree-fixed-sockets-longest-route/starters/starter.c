#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const int* degree_of;
static int room_of_path;

static int by_degree(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    if (degree_of[x - 1] != degree_of[y - 1]) return degree_of[y - 1] - degree_of[x - 1];
    return x - y;
}

static int by_middle(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    int fx = x < room_of_path - x ? x : room_of_path - x;
    int fy = y < room_of_path - y ? y : room_of_path - y;
    return fx != fy ? fy - fx : x - y;
}

/* d[i] is the degree of lighthouse i+1. Writes the cable ends into eu and ev; returns the number of cables, 0 when impossible. */
int cable_tree(int n, const int* d, int D, int* eu, int* ev) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
