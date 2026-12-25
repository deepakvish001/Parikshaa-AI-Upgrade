#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int fits(int n, int d, const long long* have, const long long* room) {
    int width = n - 2 * d - 1;
    if (width <= 0) return 1;
    long long* value = (long long*)malloc((3 * n + 1) * sizeof(long long));
    int* at = (int*)malloc((3 * n + 1) * sizeof(int));
    int head = 0, tail = 0, good = 1;
    for (int r = n; r < 2 * n + width - 1 && good; r++) {
        if (r < 2 * n) {
            long long start = have[r] - room[r - d];
            while (tail > head && value[tail - 1] >= start) tail--;
            value[tail] = start;
            at[tail++] = r;
        }
        while (at[head] <= r - width) head++;
        if (have[r + 1] - room[r + d + 1] - value[head] > 0) good = 0;
    }
    free(value);
    free(at);
    return good;
}

int shortest_walk(int n, const int* scouts, const int* beds) {
    long long* have = (long long*)calloc(3 * n + 1, sizeof(long long));
    long long* room = (long long*)calloc(3 * n + 1, sizeof(long long));
    for (int i = 0; i < 3 * n; i++) {
        have[i + 1] = have[i] + scouts[i % n];
        room[i + 1] = room[i] + beds[i % n];
    }
    int answer = -1;
    if (have[n] <= room[n]) {
        int low = 0, high = n / 2;
        while (low < high) {
            int mid = (low + high) / 2;
            if (fits(n, mid, have, room)) high = mid;
            else low = mid + 1;
        }
        answer = low;
    }
    free(have);
    free(room);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* scouts = (int*)calloc(n, sizeof(int));
    int* beds = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &scouts[i]);
    for (int i = 0; i < n; i++) scanf("%d", &beds[i]);
    printf("%d\n", shortest_walk(n, scouts, beds));
    free(scouts);
    free(beds);
    return 0;
}
