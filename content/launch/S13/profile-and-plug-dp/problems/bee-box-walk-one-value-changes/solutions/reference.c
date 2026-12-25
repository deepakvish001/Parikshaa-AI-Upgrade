#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define NONE (-1000000000000000000LL)

#define STATES 700
#define MOVES 2000

static int number[6][(1 << 14) + 1], states[6];
static int skip_from[6][MOVES], skip_to[6][MOVES], skips[6];
static int use_from[6][MOVES], use_to[6][MOVES], uses[6];
static int todo_column[6 * STATES], todo_state[6 * STATES], todo;

/* The place of the other end of the piece; ends are 1 (opens), 2 (closes), 3 (the other end is final). */
static int partner_of(int state, int p) {
    int step = (state >> (2 * p) & 3) == 1 ? 1 : -1, depth = 0;
    while (1) {
        int d = state >> (2 * p) & 3;
        if (d == 1) depth++;
        if (d == 2) depth--;
        if (depth == 0) return p;
        p += step;
    }
}

/* The state after skipping the box (-1: not allowed); fills use with the states after using it. */
static int moves_of(int state, int j, int c, int* use, int* used) {
    int done = 1 << (2 * c + 2), n = 0, answer = -1;
    *used = 0;
    if (state == done) return done;
    int down = 2 * j, right = 2 * j + 2, finals = 0, wide = j < c - 1;
    int left = state >> down & 3, up = state >> right & 3, rest = state & ~(15 << down);
    for (int p = 0; p <= c; p++) finals += (state >> (2 * p) & 3) == 3;
    if (left == 0 && up == 0) {
        if (wide) use[n++] = state | 1 << down | 2 << right;
        if (finals < 2) {
            use[n++] = state | 3 << down;
            if (wide) use[n++] = state | 3 << right;
        }
        if (state == 0) use[n++] = done;
        answer = state;
    } else if (left == 0 || up == 0) {
        int end = left + up;
        use[n++] = rest | end << down;
        if (wide) use[n++] = rest | end << right;
        if (end == 3) {
            if (rest == 0) use[n++] = done;
        } else if (finals < 2) {
            use[n++] = rest | 3 << (2 * partner_of(state, left ? j : j + 1));
        }
    } else if (left == 3 && up == 3) {
        if (rest == 0) use[n++] = done;
    } else if (left == 3) {
        use[n++] = rest | 3 << (2 * partner_of(state, j + 1));
    } else if (up == 3) {
        use[n++] = rest | 3 << (2 * partner_of(state, j));
    } else if (left == 1 && up == 1) {
        use[n++] = rest ^ 3 << (2 * partner_of(state, j + 1));
    } else if (left == 2 && up == 2) {
        use[n++] = rest ^ 3 << (2 * partner_of(state, j));
    } else if (left == 2 && up == 1) {
        use[n++] = rest;
    }
    *used = n;
    return answer;
}

/* The number of state s at the column after j; a new state gets a new number. */
static int reach(int j, int c, int s) {
    int after = (j + 1) % c;
    if (after == 0 && s != 1 << (2 * c + 2)) s <<= 2;
    if (number[after][s] < 0) {
        number[after][s] = states[after]++;
        todo_column[todo] = after;
        todo_state[todo++] = s;
    }
    return number[after][s];
}

static long long larger(long long a, long long b) { return a > b ? a : b; }

/* Report t is a[t], b[t], x[t]. Writes its answer to answers[t]. */
void best_walks(int r, int c, int honey[][6], int q, const int* a, const int* b, const int* x, long long* answers) {
    int done = 1 << (2 * c + 2), n = r * c, use[8], used;
    for (int j = 0; j < c; j++)
        for (int s = 0; s <= done; s++) number[j][s] = -1;
    number[0][0] = states[0]++;
    todo_column[0] = todo_state[0] = 0;
    todo = 1;
    while (todo > 0) {
        int j = todo_column[--todo], state = todo_state[todo], from = number[j][state];
        int skip = moves_of(state, j, c, use, &used);
        if (skip >= 0) {
            skip_from[j][skips[j]] = from;
            skip_to[j][skips[j]++] = reach(j, c, skip);
        }
        for (int k = 0; k < used; k++) {
            use_from[j][uses[j]] = from;
            use_to[j][uses[j]++] = reach(j, c, use[k]);
        }
    }

    long long(*front)[STATES] = malloc((n + 1) * sizeof(*front));
    long long *back = malloc(STATES * sizeof(long long)), *old = malloc(STATES * sizeof(long long));
    long long *through = malloc(n * sizeof(long long)), *avoid = malloc(n * sizeof(long long));
    for (int t = 0; t <= n; t++)
        for (int s = 0; s < STATES; s++) front[t][s] = NONE;
    front[0][0] = 0;
    for (int t = 0; t < n; t++) {
        int j = t % c;
        long long *now = front[t], *fresh = front[t + 1];
        for (int k = 0; k < skips[j]; k++)
            fresh[skip_to[j][k]] = larger(fresh[skip_to[j][k]], now[skip_from[j][k]]);
        for (int k = 0; k < uses[j]; k++)
            fresh[use_to[j][k]] = larger(fresh[use_to[j][k]], now[use_from[j][k]] + honey[t / c][j]);
    }
    for (int s = 0; s < STATES; s++) back[s] = NONE;
    back[number[0][done]] = 0;
    for (int t = n - 1; t >= 0; t--) {
        int j = t % c;
        long long* now = front[t];
        for (int s = 0; s < STATES; s++) old[s] = NONE;
        through[t] = avoid[t] = NONE;
        for (int k = 0; k < skips[j]; k++) {
            int f = skip_from[j][k];
            long long rest = back[skip_to[j][k]];
            avoid[t] = larger(avoid[t], now[f] + rest);
            old[f] = larger(old[f], rest);
        }
        for (int k = 0; k < uses[j]; k++) {
            int f = use_from[j][k];
            long long rest = back[use_to[j][k]];
            through[t] = larger(through[t], now[f] + rest);
            old[f] = larger(old[f], rest + honey[t / c][j]);
        }
        long long* swap = back;
        back = old;
        old = swap;
    }
    for (int k = 0; k < q; k++) {
        int t = a[k] * c + b[k];
        answers[k] = larger(avoid[t], through[t] + x[k]);
    }
    free(front);
    free(back);
    free(old);
    free(through);
    free(avoid);
}

int main(void) {
    static int honey[200][6], a[20000], b[20000], x[20000];
    static long long answers[20000];
    int r, c, q;
    if (scanf("%d %d %d", &r, &c, &q) != 3) return 0;
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) scanf("%d", &honey[i][j]);
    for (int k = 0; k < q; k++) scanf("%d %d %d", &a[k], &b[k], &x[k]);
    best_walks(r, c, honey, q, a, b, x, answers);
    for (int k = 0; k < q; k++) printf("%lld\n", answers[k]);
    return 0;
}
