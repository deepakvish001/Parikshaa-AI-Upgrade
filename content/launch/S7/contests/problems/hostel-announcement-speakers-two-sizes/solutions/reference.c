#include <stdlib.h>

long long cheapest_speakers(int n, const int* p, const int* q, const int* from, const int* to_room) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* link = (int*)malloc(2 * n * sizeof(int));
    int* end = (int*)malloc(2 * n * sizeof(int));
    int* up = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    long long (*state)[5] = malloc((n + 1) * sizeof *state);
    for (int i = 0; i <= n; i++) head[i] = -1;
    int m = 0;
    for (int i = 0; i < n - 1; i++) {
        end[m] = to_room[i];
        link[m] = head[from[i]];
        head[from[i]] = m++;
        end[m] = from[i];
        link[m] = head[to_room[i]];
        head[to_room[i]] = m++;
    }
    order[0] = 1;
    int size = 1;
    for (int i = 0; i < size; i++) {
        int x = order[i];
        for (int k = head[x]; k >= 0; k = link[k])
            if (end[k] != up[x]) {
                up[end[k]] = x;
                order[size++] = end[k];
            }
    }
    const long long BIG = 1000000000000000000LL;
#define LOW(u, v) ((u) < (v) ? (u) : (v))
    for (int i = n - 1; i >= 0; i--) {
        int x = order[i];
        long long only = 0, heard = BIG, quiet = 0, quiet_got = BIG, none4 = 0, got4 = BIG, any_small = 0, any_big = 0;
        for (int k = head[x]; k >= 0; k = link[k]) {
            int y = end[k];
            if (y == up[x]) continue;
            long long a = state[y][0], b = state[y][1], c = state[y][2], d = state[y][3], e = state[y][4];
            long long cd = LOW(c, d);
            long long low = LOW(b, cd);
            long long mid = LOW(low, e);
            heard = LOW(LOW(heard + cd, only + d), BIG);
            only = LOW(only + c, BIG);
            quiet_got = LOW(LOW(quiet_got + low, quiet + b), BIG);
            quiet = LOW(quiet + cd, BIG);
            got4 = LOW(LOW(got4 + mid, none4 + e), BIG);
            none4 = LOW(none4 + low, BIG);
            any_small = LOW(any_small + mid, BIG);
            any_big += LOW(a, mid);
        }
        state[x][0] = quiet_got;
        state[x][1] = only;
        state[x][2] = heard;
        state[x][3] = LOW(any_small + p[x], got4);
        state[x][4] = any_big + q[x];
    }
    long long answer = LOW(state[1][2], LOW(state[1][3], state[1][4]));
    free(head);
    free(link);
    free(end);
    free(up);
    free(order);
    free(state);
    return answer;
}

int main(void) {
    static int p[100005], q[100005], from[100005], to_room[100005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++) scanf("%d", &p[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &q[i]);
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &from[i], &to_room[i]);
    printf("%lld\n", cheapest_speakers(n, p, q, from, to_room));
    return 0;
}
