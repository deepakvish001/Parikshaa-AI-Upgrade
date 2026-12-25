#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int wins[400], lost[400], size_ring;
static char inside[400];

static void add(int n, char** beat, int* ring, int v, int pos) {
    for (int i = size_ring; i > pos; i--) ring[i] = ring[i - 1];
    ring[pos] = v;
    size_ring++;
    inside[v] = 1;
    for (int u = 0; u < n; u++) {
        if (beat[u][v] == '1') wins[u]++;
        else if (u != v) lost[u]++;
    }
}

/* beat[i][j] == '1' means sari i+1 beat sari j+1. Write the ring (1-based) and return 1, or return 0. */
int winning_ring(int n, char** beat, int* ring) {
    ring[0] = 0;
    size_ring = 1;
    inside[0] = 1;
    for (int v = 0; v < n; v++) {
        wins[v] = beat[v][0] == '1';
        lost[v] = beat[0][v] == '1';
    }
    while (size_ring < n) {
        int mixed = -1;
        for (int v = 0; v < n && mixed < 0; v++)
            if (!inside[v] && wins[v] && lost[v]) mixed = v;
        if (mixed >= 0) {
            for (int i = 0; i < size_ring; i++) {
                if (beat[ring[i]][mixed] == '1' && beat[mixed][ring[(i + 1) % size_ring]] == '1') {
                    add(n, beat, ring, mixed, i + 1);
                    break;
                }
            }
            continue;
        }
        int low = -1, high = -1;
        for (int b = 0; b < n && low < 0; b++) {
            if (inside[b] || !lost[b]) continue;
            for (int a = 0; a < n; a++)
                if (!inside[a] && wins[a] && beat[b][a] == '1') {
                    low = b;
                    high = a;
                    break;
                }
        }
        if (low < 0) return 0;
        add(n, beat, ring, low, 1);
        add(n, beat, ring, high, 2);
    }
    for (int i = 0; i < n; i++) ring[i]++;
    return 1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char** beat = (char**)malloc(sizeof(char*) * n);
    for (int i = 0; i < n; i++) {
        beat[i] = (char*)malloc(n + 1);
        scanf("%s", beat[i]);
    }
    int ring[400];
    if (winning_ring(n, beat, ring)) {
        for (int i = 0; i < n; i++) printf("%d ", ring[i]);
        printf("\n");
    } else {
        printf("-1\n");
    }
    return 0;
}
