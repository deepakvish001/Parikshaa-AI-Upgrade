#include <math.h>
#define STEP 200

static int by_value(const void* p, const void* q) {
    long long x = *(const long long*)p, y = *(const long long*)q;
    return (x > y) - (x < y);
}

/* types[i] is the type of vehicle i + 1; a plan is {l, r, k}. Write the cap and the vehicles through for each plan. */
void fair_caps(int n, const int* types, int q, int (*plans)[3], int* caps, int* through) {
    int width = 1;
    while ((long long)width * width * q < 2LL * n * n) width++;
    long long* order = (long long*)malloc(q * sizeof(long long));
    int* amount = (int*)calloc(n + 1, sizeof(int));
    int* level = (int*)calloc(n + STEP + 2, sizeof(int));
    int* part = (int*)calloc(n / STEP + 2, sizeof(int));
    for (int x = 0; x < q; x++) {
        int block = plans[x][0] / width;
        int r = block % 2 == 1 ? n - plans[x][1] : plans[x][1];
        order[x] = ((long long)block * (n + 1) + r) * q + x;
    }
    qsort(order, q, sizeof(long long), by_value);
    int left = 1, right = 0;
    for (int y = 0; y < q; y++) {
        int x = (int)(order[y] % q);
        int l = plans[x][0], r = plans[x][1], k = plans[x][2];
        while (left > l) {
            int f = ++amount[types[--left - 1]];
            level[f]++;
            part[f / STEP]++;
        }
        while (right < r) {
            int f = ++amount[types[right++]];
            level[f]++;
            part[f / STEP]++;
        }
        while (left < l) {
            int f = amount[types[left++ - 1]]--;
            level[f]--;
            part[f / STEP]--;
        }
        while (right > r) {
            int f = amount[types[--right]]--;
            level[f]--;
            part[f / STEP]--;
        }
        int room = k, b = 0;
        while (part[b] > 0 && part[b] <= room) room -= part[b++];
        int cap = b > 0 ? b * STEP - 1 : 0;
        while (level[cap + 1] > 0 && level[cap + 1] <= room) {
            room -= level[cap + 1];
            cap++;
        }
        while (cap > 0 && level[cap] == 0) cap--;
        caps[x] = cap;
        through[x] = k - room;
    }
    free(order); free(amount); free(level); free(part);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* types = (int*)malloc(n * sizeof(int));
    int (*plans)[3] = malloc(q * sizeof(*plans));
    int* caps = (int*)calloc(q, sizeof(int));
    int* through = (int*)calloc(q, sizeof(int));
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &types[i]) != 1) return 0;
    }
    for (int x = 0; x < q; x++) {
        if (scanf("%d %d %d", &plans[x][0], &plans[x][1], &plans[x][2]) != 3) return 0;
    }
    fair_caps(n, types, q, plans, caps, through);
    for (int x = 0; x < q; x++) printf("%d %d\n", caps[x], through[x]);
    free(types); free(plans); free(caps); free(through);
    return 0;
}
