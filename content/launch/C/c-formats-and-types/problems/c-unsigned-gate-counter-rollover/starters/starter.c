#include <inttypes.h>
#include <stdint.h>
#include <stdio.h>

// Write count_gate here
void count_gate(uint32_t start, const uint32_t *group, int n, uint32_t *shown, int *turns, uint64_t *people) {
    *shown = 0;
    *turns = 0;
    *people = 0;
}

static uint32_t group[50005];

int main(void) {
    int n;
    uint32_t start;
    if (scanf("%d %" SCNu32, &n, &start) != 2) return 0;
    for (int i = 0; i < n; i++)
        if (scanf("%" SCNu32, &group[i]) != 1) return 0;
    uint32_t shown;
    int turns;
    uint64_t people;
    count_gate(start, group, n, &shown, &turns, &people);
    printf("%" PRIu32 " %d %" PRIu64 "\n", shown, turns, people);
    return 0;
}
