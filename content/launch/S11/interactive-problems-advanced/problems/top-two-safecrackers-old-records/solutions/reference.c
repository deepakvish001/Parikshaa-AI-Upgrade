#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define UNBEATEN 4611686018427387904LL
static long long lost_at[100005], weight[100005];
static int first_by[100005];
static char many_by[100005];
static int total = 0, asked = 0, limit_q = 0, mood = 0;

int ask(int x, int y) {
    if (++asked > limit_q) {
        puts("Too many questions");
        exit(0);
    }
    int winner;
    if (lost_at[x] == UNBEATEN && lost_at[y] == UNBEATEN) {
        if (weight[x] != weight[y]) winner = weight[x] > weight[y] ? x : y;
        else if (mood) winner = x > y ? x : y;
        else winner = x < y ? x : y;
        weight[winner] += weight[x + y - winner];
    } else if (lost_at[x] == UNBEATEN || lost_at[y] == UNBEATEN) {
        winner = lost_at[x] == UNBEATEN ? x : y;
    } else {
        winner = lost_at[x] > lost_at[y] ? x : y;
    }
    int loser = x + y - winner;
    if (lost_at[loser] == UNBEATEN) lost_at[loser] = asked;
    if (first_by[loser] == 0) first_by[loser] = winner;
    else if (first_by[loser] != winner) many_by[loser] = 1;
    return winner;
}

/* victims of each unbeaten cracker, as linked lists */
static int head_of[20005], next_of[100005];
static int heap_h[20005], heap_id[20005], heap_size = 0;

static int before(int i, int j) {
    return heap_h[i] < heap_h[j] || (heap_h[i] == heap_h[j] && heap_id[i] < heap_id[j]);
}

static void heap_swap(int i, int j) {
    int h = heap_h[i], id = heap_id[i];
    heap_h[i] = heap_h[j];
    heap_id[i] = heap_id[j];
    heap_h[j] = h;
    heap_id[j] = id;
}

static void heap_push(int h, int id) {
    int i = heap_size++;
    heap_h[i] = h;
    heap_id[i] = id;
    while (i && before(i, (i - 1) / 2)) {
        heap_swap(i, (i - 1) / 2);
        i = (i - 1) / 2;
    }
}

static void heap_pop(int* h, int* id) {
    *h = heap_h[0];
    *id = heap_id[0];
    heap_swap(0, --heap_size);
    int i = 0;
    for (;;) {
        int child = 2 * i + 1;
        if (child >= heap_size) return;
        if (child + 1 < heap_size && before(child + 1, child)) child++;
        if (!before(child, i)) return;
        heap_swap(i, child);
        i = child;
    }
}

static void add_victim(int winner, int loser) {
    next_of[loser] = head_of[winner];
    head_of[winner] = loser;
}

void top_two(int n, const int* c, int* best, int* second_best) {
    int at = n + 1;
    for (int i = 1; i <= n; i++) {
        for (int k = 0; k < c[i]; k++) add_victim(i, at++);
        heap_push(c[i], i);
    }
    while (heap_size > 1) {
        int low, x, high, y;
        heap_pop(&low, &x);
        heap_pop(&high, &y);
        int winner = ask(x, y);
        add_victim(winner, x + y - winner);
        heap_push((low > high ? low : high) + 1, winner);
    }
    int champion = heap_id[0];
    int second = head_of[champion];
    for (int other = next_of[second]; other != 0;) {
        int after = next_of[other];
        second = ask(second, other);
        other = after;
    }
    *best = champion;
    *second_best = second;
}

static int proved(int a, int b) {
    if (a < 1 || a > total || b < 1 || b > total || a == b) return 0;
    int unbeaten = 0, open_ones = 0;
    for (int x = 1; x <= total; x++) {
        if (lost_at[x] == UNBEATEN) unbeaten++;
        if (first_by[x] == a && !many_by[x]) open_ones++;
    }
    return unbeaten == 1 && lost_at[a] == UNBEATEN && first_by[b] == a && !many_by[b] && open_ones == 1;
}

int main(void) {
    int n;
    if (scanf("%d %d", &n, &mood) != 2) return 0;
    static int c[20005];
    long long sum = 0;
    total = n;
    for (int i = 1; i <= n; i++) {
        if (scanf("%d", &c[i]) != 1) return 0;
        total += c[i];
        sum += 1LL << c[i];
    }
    for (int x = 1; x <= total; x++) {
        lost_at[x] = UNBEATEN;
        weight[x] = 1;
    }
    int at = n + 1;
    for (int i = 1; i <= n; i++) {
        weight[i] = 1LL << c[i];
        for (int k = 0; k < c[i]; k++, at++) {
            first_by[at] = i;
            lost_at[at] = mood ? -at : at - total - 1;
        }
    }
    int height = 0;
    while ((1LL << height) < sum) height++;
    limit_q = n - 1 + height - 1;
    int best, second;
    top_two(n, c, &best, &second);
    puts(proved(best, second) ? "proved" : "not proved");
    return 0;
}
