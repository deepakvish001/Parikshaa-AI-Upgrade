#include <limits.h>
typedef struct { long long value; int at; } Item;
static Item heap_items[100005];
static int heap_count = 0;
static long long first_value, other_value;
static int source_at;

static void heap_push(Item x) {
    int i = heap_count++;
    while (i > 0 && heap_items[(i - 1) / 2].value < x.value) {
        heap_items[i] = heap_items[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap_items[i] = x;
}

static void heap_pop(void) {
    Item x = heap_items[--heap_count];
    int i = 0;
    while (2 * i + 1 < heap_count) {
        int c = 2 * i + 1;
        if (c + 1 < heap_count && heap_items[c + 1].value > heap_items[c].value) c++;
        if (heap_items[c].value <= x.value) break;
        heap_items[i] = heap_items[c];
        i = c;
    }
    heap_items[i] = x;
}

static void offer(long long value, int j) {
    if (value > first_value) {
        if (j != source_at) other_value = first_value;
        first_value = value;
        source_at = j;
    } else if (j != source_at && value > other_value) {
        other_value = value;
    }
}

/* a[1..n] are the points, a[0] is unused. Returns the first mover's lead. */
long long best_lead(int n, int k, const long long* a) {
    long long* best = (long long*)calloc(n + 2, sizeof(long long));
    long long* second = (long long*)calloc(n + 2, sizeof(long long));
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* nxt = (int*)calloc(n + 1, sizeof(int));
    for (int i = n; i >= 1; i--) {
        int late = i < n && second[i + 1] > best[i + 1];
        Item x = {0, i + 1};
        if (i < n) x.value = a[i + 1] - best[i + 1];
        if (i < n && !late) heap_push(x);
        while (heap_count && heap_items[0].at > i + k) heap_pop();
        first_value = LLONG_MIN;
        other_value = LLONG_MIN;
        source_at = 0;
        if (heap_count) {
            Item top = heap_items[0];
            heap_pop();
            offer(top.value, top.at);
            while (heap_count && heap_items[0].at > i + k) heap_pop();
            if (heap_count) offer(heap_items[0].value, heap_items[0].at);
            heap_push(top);
        }
        for (int j = head[i]; j; j = nxt[j]) offer(a[j] - second[j], j);
        if (late) heap_push(x);
        if (first_value == LLONG_MIN) continue;
        best[i] = first_value;
        second[i] = other_value == LLONG_MIN ? 0 : other_value;
        int before = 2 * i - source_at;
        if (before >= 1) {
            nxt[i] = head[before];
            head[before] = i;
        }
    }
    long long answer = best[1];
    free(best);
    free(second);
    free(head);
    free(nxt);
    return answer;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long* a = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", best_lead(n, k, a));
    free(a);
    return 0;
}
