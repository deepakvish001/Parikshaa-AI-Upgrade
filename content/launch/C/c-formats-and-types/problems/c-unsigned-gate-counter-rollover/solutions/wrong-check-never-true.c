#include <inttypes.h>
#include <stdint.h>
#include <stdio.h>

void count_gate(uint32_t start, const uint32_t *group, int n, uint32_t *shown, int *turns, uint64_t *people) {
    uint32_t now = start;
    int count = 0;
    uint64_t total = 0;
    for (int i = 0; i < n; i++) {
        uint32_t next = now + group[i];
        if (now + group[i] > UINT32_MAX) count++;
        now = next;
        total += group[i];
    }
    *shown = now;
    *turns = count;
    *people = total;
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
