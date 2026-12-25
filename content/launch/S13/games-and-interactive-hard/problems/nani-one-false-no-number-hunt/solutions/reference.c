#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int limit_, secret_, style_, lied, number_count, asked_count;
int state_[1000];  /* for each number: 0 fits without a false no, 1 needs one false no, 2 is out */
int asked[50][1000], asked_size[50];

/* Is Nani's number on this list? */
int ask(const int* numbers, int size) {
    if (asked_count == limit_) {
        printf("Too many questions\n");
        exit(0);
    }
    char read[1000] = {0};
    asked_size[asked_count] = size;
    for (int i = 0; i < size; i++) {
        read[numbers[i]] = 1;
        asked[asked_count][i] = numbers[i];
    }
    asked_count++;
    int yes;
    if (secret_ > 0) {
        yes = read[secret_];
        if (yes && style_ > 0 && asked_count >= style_ && !lied) {
            yes = 0;
            lied = 1;
        }
    } else {
        /* she keeps the side that looks harder for you */
        int weight = style_ > 0 ? style_ : limit_ - asked_count + 1, balance = 0;
        for (int v = 1; v <= number_count; v++) {
            if (state_[v] == 0) balance += read[v] ? weight - 1 : -weight;
            if (state_[v] == 1) balance += read[v] ? 1 : -1;
        }
        yes = balance > 0;
    }
    for (int v = 1; v <= number_count; v++) {
        if (yes && !read[v]) state_[v] = 2;
        if (!yes && read[v] && state_[v] < 2) state_[v]++;
    }
    return yes;
}

/* Return the number. Call ask(numbers, size) at most q times. */
int find_number(int n, int q) {
    static int room[20][1000], pick[20][1000];
    for (int r = 0; r <= q; r++)
        for (int a = 0; a <= n; a++) room[r][a] = -1;
    room[0][0] = 1;
    room[0][1] = 0;
    for (int r = 1; r <= q; r++) {
        const int* before = room[r - 1];
        for (int a = 0; a <= n; a++) {
            for (int x = 0; x <= a; x++) {
                if (before[x] < 0 || before[a - x] < x) continue;
                int now = before[x] + before[a - x] - x;
                if (now > room[r][a]) {
                    room[r][a] = now;
                    pick[r][a] = x;
                }
            }
        }
    }
    int fresh[1000], used[1000], numbers[1000], a = n, b = 0, left = q;
    for (int v = 1; v <= n; v++) fresh[v - 1] = v;
    while (a + b > 1) {
        int x = pick[left][a];
        left--;
        int y = b < room[left][x] ? b : room[left][x];
        for (int i = 0; i < x; i++) numbers[i] = fresh[i];
        for (int i = 0; i < y; i++) numbers[x + i] = used[i];
        if (ask(numbers, x + y)) {
            a = x;
            b = y;
        } else {
            for (int i = y; i < b; i++) used[i - y] = used[i];
            b -= y;
            for (int i = 0; i < x; i++) used[b++] = fresh[i];
            for (int i = x; i < a; i++) fresh[i - x] = fresh[i];
            a -= x;
        }
    }
    return a > 0 ? fresh[0] : used[0];
}

int main(void) {
    if (scanf("%d %d %d %d", &number_count, &limit_, &secret_, &style_) != 4) return 0;
    int answer = find_number(number_count, limit_);
    printf("%d\n%d\n", answer, asked_count);
    for (int i = 0; i < asked_count; i++) {
        printf("%d", asked_size[i]);
        for (int j = 0; j < asked_size[i]; j++) printf(" %d", asked[i][j]);
        printf("\n");
    }
    return 0;
}
