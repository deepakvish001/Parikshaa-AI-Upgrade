#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long *PX, *PY;
static int *OFF[2], *LEN[2], N, USED;
static long long found_x, found_y;

static void build(const long long* x, const long long* y) {
    PX = malloc((size_t)(40 * N + 4) * sizeof *PX);
    PY = malloc((size_t)(40 * N + 4) * sizeof *PY);
    for (int s = 0; s < 2; s++) OFF[s] = calloc(2 * N, sizeof(int)), LEN[s] = calloc(2 * N, sizeof(int));
    USED = 0;
    for (int i = 2 * N - 1; i >= 1; i--) {
        for (int s = 0; s < 2; s++) {
            int start = USED;
            OFF[s][i] = start;
            if (i >= N) {
                PX[USED] = x[i - N];
                PY[USED++] = y[i - N];
                LEN[s][i] = 1;
                continue;
            }
            int a = OFF[s][2 * i], ae = a + LEN[s][2 * i], b = OFF[s][2 * i + 1], be = b + LEN[s][2 * i + 1];
            long long sign = s == 0 ? -1 : 1;
            while (a < ae || b < be) {
                int left = b >= be || (a < ae && (PX[a] < PX[b] || (PX[a] == PX[b] && PY[a] <= PY[b])));
                int from = left ? a++ : b++;
                long long cx = PX[from], cy = PY[from];
                if (USED > start && PX[USED - 1] == cx && PY[USED - 1] == cy) continue;
                while (USED - start > 1) {
                    long long ox = PX[USED - 2], oy = PY[USED - 2];
                    if (sign * ((PX[USED - 1] - ox) * (cy - oy) - (PY[USED - 1] - oy) * (cx - ox)) > 0) break;
                    USED--;
                }
                PX[USED] = cx;
                PY[USED++] = cy;
            }
            LEN[s][i] = USED - start;
        }
    }
}

static void support(const int* nodes, int count, long long vx, long long vy) {
    long long ux = -vx, uy = -vy, best = 9000000000000000000LL;
    int s = uy >= 0 ? 0 : 1;
    for (int k = 0; k < count; k++) {
        int base = OFF[s][nodes[k]], lo = 0, hi = LEN[s][nodes[k]] - 1;
        if (uy == 0) {
            lo = ux > 0 ? hi : 0;
        } else {
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (ux * (PX[base + mid + 1] - PX[base + mid]) + uy * (PY[base + mid + 1] - PY[base + mid]) > 0) lo = mid + 1;
                else hi = mid;
            }
        }
        long long value = vx * PX[base + lo] + vy * PY[base + lo];
        if (value < best) best = value, found_x = PX[base + lo], found_y = PY[base + lo];
    }
}

static double gap_to(long long ax, long long ay, long long bx, long long by) {
    long long dx = bx - ax, dy = by - ay, length = dx * dx + dy * dy, t = -(ax * dx + ay * dy);
    if (t <= 0) return (double)(ax * ax + ay * ay);
    if (t >= length) return (double)(bx * bx + by * by);
    double c = (double)(ax * by - ay * bx);
    return c * c / (double)length;
}

static double closest_distance(const int* nodes, int count, long long ax, long long ay) {
    long long bx = 0, by = 0;
    int two = 0;
    while (1) {
        if (!two) {
            if (ax == 0 && ay == 0) return 0;
            support(nodes, count, ax, ay);
            if (found_x * ax + found_y * ay >= ax * ax + ay * ay) return hypot((double)ax, (double)ay);
            bx = found_x, by = found_y, two = 1;
            continue;
        }
        long long dx = bx - ax, dy = by - ay, length = dx * dx + dy * dy, t = -(ax * dx + ay * dy);
        if (t <= 0) {
            two = 0;
            continue;
        }
        if (t >= length) {
            ax = bx, ay = by, two = 0;
            continue;
        }
        long long turn = ax * by - ay * bx;
        if (turn == 0) return 0;
        long long nx = turn > 0 ? dy : -dy, ny = turn > 0 ? -dx : dx, height = llabs(turn);
        support(nodes, count, nx, ny);
        long long wx = found_x, wy = found_y;
        if (nx * wx + ny * wy >= height) return (double)height / sqrt((double)length);
        long long bw = bx * wy - by * wx, wa = wx * ay - wy * ax;
        if ((turn > 0 && bw >= 0 && wa >= 0) || (turn < 0 && bw <= 0 && wa <= 0)) return 0;
        if (gap_to(ax, ay, wx, wy) > gap_to(bx, by, wx, wy)) ax = bx, ay = by;
        bx = wx, by = wy;
    }
}

/* n lamps (x, y); q nights (l, r), 1-indexed. Write one distance for each night into answers. */
void farthest_spots(int n, const long long* x, const long long* y, int q, const int* l, const int* r, double* answers) {
    N = n;
    build(x, y);
    int nodes[64];
    for (int k = 0; k < q; k++) {
        int count = 0;
        for (int lo = l[k] - 1 + n, hi = r[k] + n; lo < hi; lo >>= 1, hi >>= 1) {
            if (lo & 1) nodes[count++] = lo++;
            if (hi & 1) nodes[count++] = --hi;
        }
        answers[k] = 2 * closest_distance(nodes, count, x[l[k] - 1], y[l[k] - 1]);
    }
    free(PX);
    free(PY);
    for (int s = 0; s < 2; s++) free(OFF[s]), free(LEN[s]);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long* x = malloc(n * sizeof *x);
    long long* y = malloc(n * sizeof *y);
    int* l = malloc(q * sizeof *l);
    int* r = malloc(q * sizeof *r);
    double* answers = malloc(q * sizeof *answers);
    for (int i = 0; i < n; i++) scanf("%lld %lld", &x[i], &y[i]);
    for (int k = 0; k < q; k++) scanf("%d %d", &l[k], &r[k]);
    farthest_spots(n, x, y, q, l, r, answers);
    for (int k = 0; k < q; k++) printf("%.9f\n", answers[k]);
    free(x);
    free(y);
    free(l);
    free(r);
    free(answers);
    return 0;
}
