#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *slot_of, *head_at, *next_item, *item_edge;
static char* used_edge;

static void split_slots(int n, const int* a, const int* c, const int* edges, int count, int degree, int low) {
    if (degree == 1) {
        for (int i = 0; i < count; i++) slot_of[edges[i]] = low;
        return;
    }
    for (int v = 0; v < 2 * n; v++) head_at[v] = -1;
    int items = 0;
    for (int i = 0; i < count; i++) {
        int e = edges[i];
        used_edge[e] = 0;
        item_edge[items] = e;
        next_item[items] = head_at[a[e] - 1];
        head_at[a[e] - 1] = items++;
        item_edge[items] = e;
        next_item[items] = head_at[n + c[e] - 1];
        head_at[n + c[e] - 1] = items++;
    }
    int* halves[2];
    int size[2] = {0, 0};
    halves[0] = (int*)malloc(sizeof(int) * (count / 2 + 1));
    halves[1] = (int*)malloc(sizeof(int) * (count / 2 + 1));
    for (int start = 0; start < 2 * n; start++) {
        int at = start, side = 0;
        while (1) {
            while (head_at[at] >= 0 && used_edge[item_edge[head_at[at]]]) head_at[at] = next_item[head_at[at]];
            if (head_at[at] < 0) break;
            int e = item_edge[head_at[at]];
            used_edge[e] = 1;
            halves[side][size[side]++] = e;
            side ^= 1;
            at ^= (a[e] - 1) ^ (n + c[e] - 1);
        }
    }
    split_slots(n, a, c, halves[0], size[0], degree / 2, low);
    split_slots(n, a, c, halves[1], size[1], degree / 2, low + degree / 2);
    free(halves[0]);
    free(halves[1]);
}

/* Booking i pairs assistant a[i] with customer c[i]. Write a slot (1..d) for each booking into slot. */
void assign_slots(int n, int d, const int* a, const int* c, int* slot) {
    int m = n * d;
    slot_of = slot;
    used_edge = (char*)malloc(m);
    head_at = (int*)malloc(sizeof(int) * 2 * n);
    next_item = (int*)malloc(sizeof(int) * 2 * m);
    item_edge = (int*)malloc(sizeof(int) * 2 * m);
    int* all = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) all[i] = i;
    split_slots(n, a, c, all, m, d, 1);
    free(all);
    free(used_edge);
    free(head_at);
    free(next_item);
    free(item_edge);
}

int main(void) {
    int n, d;
    if (scanf("%d %d", &n, &d) != 2) return 0;
    int m = n * d;
    int* a = (int*)malloc(sizeof(int) * m);
    int* c = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &c[i]);
    int* slot = (int*)calloc(m, sizeof(int));
    assign_slots(n, d, a, c, slot);
    for (int i = 0; i < m; i++) printf("%d ", slot[i]);
    printf("\n");
    free(slot);
    free(a);
    free(c);
    return 0;
}
