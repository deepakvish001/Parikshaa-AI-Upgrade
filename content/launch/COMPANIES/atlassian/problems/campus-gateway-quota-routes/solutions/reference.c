#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char service[8];
    long long limit;
    int alive, head, size, room;
    long long* times;
} Route;

typedef struct Node {
    struct Node* parent;
    char word[8];
    Route route, tail;
    struct Node* next;
} Node;

#define BUCKETS 262147
static Node* table[BUCKETS];
static Node root;
static long long width;
static int matched;

static Node* child(Node* parent, const char* word, int make) {
    unsigned long long h = (unsigned long long)(size_t)parent * 1000003ULL;
    for (const char* c = word; *c; c++) h = h * 131 + (unsigned char)*c;
    int b = (int)(h % BUCKETS);
    for (Node* x = table[b]; x; x = x->next)
        if (x->parent == parent && strcmp(x->word, word) == 0) return x;
    if (!make) return NULL;
    Node* x = (Node*)calloc(1, sizeof(Node));
    x->parent = parent;
    strcpy(x->word, word);
    x->next = table[b];
    table[b] = x;
    return x;
}

static int split(const char* path, char words[7][8]) {
    int n = 0, len = 0;
    for (int i = 1;; i++) {
        if (path[i] == '/' || path[i] == 0) {
            words[n][len] = 0;
            n++;
            len = 0;
            if (path[i] == 0) return n;
        } else {
            words[n][len++] = path[i];
        }
    }
}

static Route* find_route(const char* pattern) {
    char words[7][8];
    int n = split(pattern, words);
    int rest = strcmp(words[n - 1], "**") == 0;
    if (rest) n--;
    Node* node = &root;
    for (int i = 0; i < n; i++) node = child(node, words[i], 1);
    return rest ? &node->tail : &node->route;
}

static const char* take(Route* route, long long t) {
    if (!route->alive) return NULL;
    matched = 1;
    while (route->head < route->size && route->times[route->head] <= t - width) route->head++;
    if (route->size - route->head >= route->limit) return NULL;
    if (route->size == route->room) {
        route->room = route->room * 2 + 4;
        route->times = (long long*)realloc(route->times, route->room * sizeof(long long));
    }
    route->times[route->size++] = t;
    return route->service;
}

static const char* walk(Node* node, int i, int n, char words[7][8], long long t) {
    if (i == n) return take(&node->route, t);
    const char* keys[2];
    keys[0] = words[i];
    keys[1] = "*";
    for (int k = 0; k < 2; k++) {
        Node* next = child(node, keys[k], 0);
        if (!next) continue;
        const char* got = walk(next, i + 1, n, words, t);
        if (got) return got;
    }
    return take(&node->tail, t);
}

int main(void) {
    int q;
    if (scanf("%lld %d", &width, &q) != 2) return 0;
    for (int i = 0; i < q; i++) {
        char command[8], path[64];
        scanf("%7s", command);
        if (command[0] == 'A') {
            char service[8];
            long long limit;
            scanf("%63s %7s %lld", path, service, &limit);
            Route* route = find_route(path);
            puts(route->alive ? "REPLACED" : "ADDED");
            strcpy(route->service, service);
            route->limit = limit;
            route->alive = 1;
            route->head = route->size = 0;
        } else if (command[0] == 'D') {
            scanf("%63s", path);
            Route* route = find_route(path);
            puts(route->alive ? "DELETED" : "ERR not_found");
            route->alive = 0;
        } else {
            long long t;
            scanf("%lld %63s", &t, path);
            char words[7][8];
            int n = split(path, words);
            matched = 0;
            const char* got = walk(&root, 0, n, words, t);
            puts(got ? got : (matched ? "ERR limit" : "ERR no_route"));
        }
    }
    return 0;
}
