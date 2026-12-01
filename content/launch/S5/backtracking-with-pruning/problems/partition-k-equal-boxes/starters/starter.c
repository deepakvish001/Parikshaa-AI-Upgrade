#include <stdio.h>

static int n, k, target;
static int w[24], order_[24], line_w[24], used[24], truck[24];

int load_truck(int t, int start, int load, const int *free_after);

/* Start truck t with the first free parcel of the line, then call load_truck.
   Return 1 when every parcel gets a truck. */
int open_truck(int t) {
    /* TODO: your code here */
    return 0;
}

/* Add parcels from line position start on to truck t, which already carries load.
   When the truck is exactly full, call open_truck(t + 1). */
int load_truck(int t, int start, int load, const int *free_after) {
    /* TODO: your code here */
    return 0;
}

/* Return 1 and fill truck[] (line order) when a packing exists, else 0. */
int pack_trucks(void) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
