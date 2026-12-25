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


void top_two(int n, const int* c, int* best, int* second_best) {
    /* TODO: your code here */
    *best = 0;
    *second_best = 0;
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
