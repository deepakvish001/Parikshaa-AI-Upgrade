#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int root[20005];
static long long porters[20005], wanted[20005];

static int find_root(int x) {
    while (root[x] != x) x = root[x] = root[root[x]];
    return x;
}

static long long low_of(long long x, long long y) { return x < y ? x : y; }

static long long delivered(int n, int m, int x, const int* a, const int* b, const int* u, const int* v, const int* s) {
    for (int i = 0; i < n; i++) { root[i] = i; porters[i] = 0; wanted[i] = 0; }
    for (int j = 0; j < m; j++)
        if (s[j] <= x) root[find_root(u[j] - 1)] = find_root(v[j] - 1);
    for (int i = 0; i < n; i++) {
        porters[find_root(i)] += a[i];
        wanted[find_root(i)] += b[i];
    }
    long long total = 0, gain = 0;
    for (int i = 0; i < n; i++) total += low_of(porters[i], wanted[i]);
    for (int j = 0; j < m; j++) {
        int g = find_root(u[j] - 1), h = find_root(v[j] - 1);
        if (g == h) continue;
        long long more = low_of(porters[g] + porters[h], wanted[g] + wanted[h]) - low_of(porters[g], wanted[g]) - low_of(porters[h], wanted[h]);
        if (more > gain) gain = more;
    }
    return total + gain;
}

static int by_value(const void* x, const void* y) {
    int a = *(const int*)x, b = *(const int*)y;
    return (a > b) - (a < b);
}

/* lane j joins u[j] and v[j] and has slope s[j] */
int least_stamina(int n, int m, int p, const int* a, const int* b, const int* u, const int* v, const int* s) {
    int* values = (int*)malloc((m + 1) * sizeof(int));
    values[0] = 0;
    for (int j = 0; j < m; j++) values[j + 1] = s[j];
    qsort(values, m + 1, sizeof(int), by_value);
    int low = 0, high = m + 1;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (delivered(n, m, values[mid], a, b, u, v, s) >= p) high = mid;
        else low = mid + 1;
    }
    int answer = low <= m ? values[low] : -1;
    free(values);
    return answer;
}

int main(void) {
    int n, m, p;
    if (scanf("%d %d %d", &n, &m, &p) != 3) return 0;
    static int a[20005], b[20005], u[30005], v[30005], s[30005];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &b[i]);
    for (int j = 0; j < m; j++) scanf("%d %d %d", &u[j], &v[j], &s[j]);
    printf("%d\n", least_stamina(n, m, p, a, b, u, v, s));
    return 0;
}
