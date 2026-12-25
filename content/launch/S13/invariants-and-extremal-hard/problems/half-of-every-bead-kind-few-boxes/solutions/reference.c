#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static double size_of(double a) { return a < 0 ? -a : a; }

/* v gets a direction with sum v[j] * box held[j] = 0 and largest |v[j]| = 1, for the d + 1 held boxes */
static void kernel(int (*boxes)[6], const int* held, int d, double* v) {
    double rows[6][7];
    int place[7], m = d + 1, step = 0;
    for (int j = 0; j < m; j++) {
        place[j] = j;
        v[j] = 0;
        for (int i = 0; i < d; i++) rows[i][j] = boxes[held[j]][i];
    }
    for (; step < d; step++) {
        double top = 0;
        int r = -1, c = -1;
        for (int i = step; i < d; i++) {
            for (int j = step; j < m; j++) {
                if (size_of(rows[i][place[j]]) > top) {
                    top = size_of(rows[i][place[j]]);
                    r = i;
                    c = j;
                }
            }
        }
        if (top < 1e-7) break;
        for (int j = 0; j < m; j++) {
            double keep = rows[step][j];
            rows[step][j] = rows[r][j];
            rows[r][j] = keep;
        }
        int p = place[step];
        place[step] = place[c];
        place[c] = p;
        for (int i = step + 1; i < d; i++) {
            double f = rows[i][place[step]] / rows[step][place[step]];
            for (int j = step; j < m; j++) rows[i][place[j]] -= f * rows[step][place[j]];
        }
    }
    double most = 1;
    v[place[step]] = 1;
    for (int i = step - 1; i >= 0; i--) {
        double sum = 0;
        for (int j = i + 1; j <= step; j++) sum += rows[i][place[j]] * v[place[j]];
        v[place[i]] = -sum / rows[i][place[i]];
        if (size_of(v[place[i]]) > most) most = size_of(v[place[i]]);
    }
    for (int j = 0; j < m; j++) v[j] /= most;
}

/* boxes[i][j]: beads of kind j + 1 in box i + 1. Writes the chosen box numbers, returns how many. */
int pick_boxes(int n, int d, int (*boxes)[6], int* chosen) {
    int* state = (int*)calloc(n, sizeof(int)); /* 1 full, -1 empty, 0 cut */
    int held[7], size = 0, full = 0, none = 0;
    double x[7], v[7];
    for (int i = 0; i < n; i++) {
        held[size] = i;
        x[size++] = 0.5;
        if (size <= d) continue;
        kernel(boxes, held, d, v);
        double step = 1e18;
        for (int j = 0; j < size; j++) {
            double most = v[j] > 0 ? (1 - x[j]) / v[j] : v[j] < 0 ? x[j] / -v[j] : 1e18;
            if (most < step) step = most;
        }
        int keep = 0;
        for (int j = 0; j < size; j++) {
            double part = x[j] + step * v[j];
            if (part < 1e-12) {
                state[held[j]] = -1;
                none++;
            } else if (part > 1 - 1e-12) {
                state[held[j]] = 1;
                full++;
            } else {
                held[keep] = held[j];
                x[keep++] = part;
            }
        }
        size = keep;
    }
    int side = full <= none ? 1 : -1, count_chosen = 0;
    for (int i = 0; i < n; i++) {
        if (state[i] == side || state[i] == 0) chosen[count_chosen++] = i + 1;
    }
    free(state);
    return count_chosen;
}

int main(void) {
    int n, d;
    if (scanf("%d %d", &n, &d) != 2) return 0;
    int(*boxes)[6] = (int(*)[6])malloc(n * sizeof(*boxes));
    int* chosen = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < d; j++) scanf("%d", &boxes[i][j]);
    }
    int size = pick_boxes(n, d, boxes, chosen);
    printf("%d\n", size);
    for (int i = 0; i < size; i++) printf("%d ", chosen[i]);
    printf("\n");
    free(boxes);
    free(chosen);
    return 0;
}
