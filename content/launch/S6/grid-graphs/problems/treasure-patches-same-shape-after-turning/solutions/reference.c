#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long* pool;

typedef struct {
    int from, size;
} Name;

static int by_value(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}

static int by_name(const void* x, const void* y) {
    const Name* a = (const Name*)x;
    const Name* b = (const Name*)y;
    if (a->size != b->size) return a->size - b->size;
    for (int i = 0; i < a->size; i++)
        if (pool[a->from + i] != pool[b->from + i]) return pool[a->from + i] < pool[b->from + i] ? -1 : 1;
    return 0;
}
/* rows holds n strings of m characters. Writes shapes and most into answer. */
void patch_shapes(int n, int m, char** rows, int* answer) {
    int total = n * m, used = 0, names = 0;
    char* seen = (char*)calloc(total, 1);
    int* patch = (int*)malloc(total * sizeof(int));
    int* row_of = (int*)malloc(total * sizeof(int));
    int* col_of = (int*)malloc(total * sizeof(int));
    long long* form = (long long*)malloc(total * sizeof(long long));
    Name* list = (Name*)malloc(total * sizeof(Name));
    pool = (long long*)malloc(total * sizeof(long long));
    int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    for (int start = 0; start < total; start++) {
        if (seen[start] || rows[start / m][start % m] != '#') continue;
        seen[start] = 1;
        int size = 0;
        patch[size++] = start;
        for (int head = 0; head < size; head++) {
            int v = patch[head];
            for (int d = 0; d < 4; d++) {
                int a = v / m + dr[d], b = v % m + dc[d];
                if (a >= 0 && a < n && b >= 0 && b < m && rows[a][b] == '#' && !seen[a * m + b]) {
                    seen[a * m + b] = 1;
                    patch[size++] = a * m + b;
                }
            }
        }
        for (int i = 0; i < size; i++) {
            row_of[i] = patch[i] / m;
            col_of[i] = patch[i] % m;
        }
        long long* name = pool + used;
        for (int turn = 0; turn < 4; turn++) {
            int low_r = row_of[0], low_c = col_of[0];
            for (int i = 1; i < size; i++) {
                if (row_of[i] < low_r) low_r = row_of[i];
                if (col_of[i] < low_c) low_c = col_of[i];
            }
            for (int i = 0; i < size; i++) form[i] = (row_of[i] - low_r) * 1000000LL + col_of[i] - low_c;
            qsort(form, size, sizeof(long long), by_value);
            int smaller = turn == 0;
            for (int i = 0; !smaller && i < size; i++) {
                if (form[i] != name[i]) {
                    smaller = form[i] < name[i];
                    break;
                }
            }
            if (smaller) memcpy(name, form, size * sizeof(long long));
            for (int i = 0; i < size; i++) {
                int r = row_of[i];
                row_of[i] = col_of[i];
                col_of[i] = -r;
            }
        }
        list[names].from = used;
        list[names].size = size;
        names++;
        used += size;
    }
    qsort(list, names, sizeof(Name), by_name);
    int shapes = 0, most = 0, run = 0;
    for (int i = 0; i < names; i++) {
        if (i == 0 || by_name(&list[i - 1], &list[i]) != 0) {
            shapes++;
            run = 0;
        }
        run++;
        if (run > most) most = run;
    }
    answer[0] = shapes;
    answer[1] = most;
    free(seen);
    free(patch);
    free(row_of);
    free(col_of);
    free(form);
    free(list);
    free(pool);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    char** rows = (char**)malloc(n * sizeof(char*));
    for (int i = 0; i < n; i++) {
        rows[i] = (char*)malloc(m + 1);
        scanf("%s", rows[i]);
    }
    int answer[2];
    patch_shapes(n, m, rows, answer);
    printf("%d %d\n", answer[0], answer[1]);
    return 0;
}
