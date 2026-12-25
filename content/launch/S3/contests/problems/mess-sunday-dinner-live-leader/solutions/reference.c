#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Student who[i] now wants dish[i] (0 takes the vote back). Writes the leader after each message into answer. */
void vote_leaders(int n, int d, int q, const int* who, const int* dish, int* answer) {
    /* One queue of dishes for each vote count: the head has held that count the longest. */
    int* vote = (int*)calloc(n + 1, sizeof(int));
    int* total = (int*)calloc(d + 1, sizeof(int));
    int* next = (int*)calloc(d + 1, sizeof(int));
    int* prev = (int*)calloc(d + 1, sizeof(int));
    int* head = (int*)calloc(n + 2, sizeof(int));
    int* tail = (int*)calloc(n + 2, sizeof(int));
    int top = 0;
    for (int i = 0; i < q; i++) {
        int old = vote[who[i]];
        if (old != dish[i]) {
            for (int side = 0; side < 2; side++) {
                int x = side == 0 ? old : dish[i];
                if (x == 0) continue;
                int c = total[x];
                if (c > 0) {
                    if (prev[x]) next[prev[x]] = next[x];
                    else head[c] = next[x];
                    if (next[x]) prev[next[x]] = prev[x];
                    else tail[c] = prev[x];
                }
                c += side == 0 ? -1 : 1;
                total[x] = c;
                if (c > 0) {
                    prev[x] = tail[c];
                    next[x] = 0;
                    if (tail[c]) next[tail[c]] = x;
                    else head[c] = x;
                    tail[c] = x;
                }
                if (c > top) top = c;
                while (top > 0 && !head[top]) top--;
            }
            vote[who[i]] = dish[i];
        }
        answer[i] = top ? head[top] : 0;
    }
    free(vote);
    free(total);
    free(next);
    free(prev);
    free(head);
    free(tail);
}

int main(void) {
    int n, d, q;
    if (scanf("%d %d %d", &n, &d, &q) != 3) return 0;
    int* who = (int*)calloc(q, sizeof(int));
    int* dish = (int*)calloc(q, sizeof(int));
    int* answer = (int*)calloc(q, sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d", &who[i], &dish[i]);
    vote_leaders(n, d, q, who, dish, answer);
    for (int i = 0; i < q; i++) printf("%d\n", answer[i]);
    free(who);
    free(dish);
    free(answer);
    return 0;
}
