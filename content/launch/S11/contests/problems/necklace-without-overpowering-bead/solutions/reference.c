#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long most, sum; } Item;

static int by_most(const void* x, const void* y) {
    long long a = ((const Item*)x)->most, b = ((const Item*)y)->most;
    return (a > b) - (a < b);
}

static int by_value(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}

static int below(const long long* sums, int count, long long value) {
    int low = 0, high = count;
    while (low < high) {
        int mid = (low + high) / 2;
        if (sums[mid] < value) low = mid + 1;
        else high = mid;
    }
    return low;
}

static long long pairs_of(Item* items, int count, int middle) {
    qsort(items, count, sizeof(Item), by_most);
    long long* sums = malloc(count * sizeof(long long));
    for (int i = 0; i < count; i++) sums[i] = items[i].sum;
    qsort(sums, count, sizeof(long long), by_value);
    int* tree = calloc(count + 1, sizeof(int));
    long long found = 0;
    for (int k = 0; k < count; k++) {
        long long least = 2 * items[k].most + middle - items[k].sum + 1;
        int smaller = 0;
        for (int i = below(sums, count, least); i > 0; i &= i - 1) smaller += tree[i];
        found += k - smaller;
        for (int i = below(sums, count, items[k].sum) + 1; i <= count; i += i & -i) tree[i]++;
    }
    free(sums);
    free(tree);
    return found;
}
/* w[i] is the weight of bead i + 1; link i joins from[i] and to[i]. Returns the count. */
long long balanced_paths(int n, const int* w, const int* from, const int* to) {
    int* head = malloc((n + 1) * sizeof(int));
    int* next = malloc(2 * n * sizeof(int));
    int* end = malloc(2 * n * sizeof(int));
    for (int v = 0; v <= n; v++) head[v] = -1;
    int edges = 0;
    for (int i = 0; i < n - 1; i++) {
        end[edges] = to[i];
        next[edges] = head[from[i]];
        head[from[i]] = edges++;
        end[edges] = from[i];
        next[edges] = head[to[i]];
        head[to[i]] = edges++;
    }
    char* removed = calloc(n + 1, 1);
    int* parent = calloc(n + 1, sizeof(int));
    int* size = calloc(n + 1, sizeof(int));
    int* order = calloc(n, sizeof(int));
    int* todo = calloc(n + 1, sizeof(int));
    int* most = calloc(n + 1, sizeof(int));
    long long* total = calloc(n + 1, sizeof(long long));
    Item* everything = malloc(n * sizeof(Item));
    Item* items = malloc(n * sizeof(Item));
    long long answer = 0;
    int waiting = 0;
    todo[waiting++] = 1;
    while (waiting > 0) {
        int start = todo[--waiting];
        parent[start] = 0;
        int count = 1;
        order[0] = start;
        for (int i = 0; i < count; i++) {
            int v = order[i];
            for (int e = head[v]; e >= 0; e = next[e]) {
                int x = end[e];
                if (x != parent[v] && !removed[x]) {
                    parent[x] = v;
                    order[count++] = x;
                }
            }
        }
        for (int i = 0; i < count; i++) size[order[i]] = 1;
        int middle = 0;
        for (int i = count - 1; i >= 0; i--) {
            int v = order[i];
            if (middle == 0 && 2 * size[v] >= count) middle = v;
            if (parent[v] != 0) size[parent[v]] += size[v];
        }
        removed[middle] = 1;
        int own = w[middle - 1];
        int all = 0;
        everything[all++] = (Item){own, own};
        for (int f = head[middle]; f >= 0; f = next[f]) {
            int first = end[f];
            if (removed[first]) continue;
            parent[first] = middle;
            most[first] = own > w[first - 1] ? own : w[first - 1];
            total[first] = (long long)own + w[first - 1];
            int length = 1;
            order[0] = first;
            for (int i = 0; i < length; i++) {
                int v = order[i];
                for (int e = head[v]; e >= 0; e = next[e]) {
                    int x = end[e];
                    if (x != parent[v] && !removed[x]) {
                        parent[x] = v;
                        most[x] = most[v] > w[x - 1] ? most[v] : w[x - 1];
                        total[x] = total[v] + w[x - 1];
                        order[length++] = x;
                    }
                }
            }
            for (int i = 0; i < length; i++) {
                items[i] = (Item){most[order[i]], total[order[i]]};
                everything[all++] = items[i];
            }
            answer -= pairs_of(items, length, own);
            todo[waiting++] = first;
        }
        answer += pairs_of(everything, all, own);
    }
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* w = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    int* from = malloc(n * sizeof(int));
    int* to = malloc(n * sizeof(int));
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &from[i], &to[i]);
    printf("%lld\n", balanced_paths(n, w, from, to));
    return 0;
}
