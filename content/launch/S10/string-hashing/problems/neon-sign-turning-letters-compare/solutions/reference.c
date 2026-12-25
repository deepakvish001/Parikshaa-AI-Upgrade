#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 2147483647LL

static int size_n, step_of[100005];
static long long power_of[100005], plain_tree[100005], hash_tree[100005];

static void change(int i, int amount) {
    int fresh = ((step_of[i] + amount) % 26 + 26) % 26;
    long long delta = fresh - step_of[i];
    step_of[i] = fresh;
    long long weighted = delta * power_of[i];
    for (; i <= size_n; i += i & -i) {
        plain_tree[i] += delta;
        hash_tree[i] += weighted;
    }
}

static long long total(const long long* tree, int i) {
    long long result = 0;
    for (; i > 0; i &= i - 1) result += tree[i];
    return result;
}

/* events[i] is {kind, x, y, z}. Writes the answers of the kind 2 events and returns how many. */
int sign_answers(int n, const char* sign, int q, int events[][4], int* answers) {
    size_n = n;
    long long base = 1000003 + (long long)(time(NULL) % 1000003) * 97;
    power_of[0] = 1;
    for (int i = 1; i <= n; i++) power_of[i] = power_of[i - 1] * base % MOD;
    int before = 0;
    for (int i = 1; i <= n; i++) {
        change(i, sign[i - 1] - 'a' - before);
        before = sign[i - 1] - 'a';
    }
    int made = 0;
    for (int k = 0; k < q; k++) {
        int x = events[k][1], y = events[k][2], z = events[k][3];
        if (events[k][0] == 1) {
            change(x, z);
            if (y < n) change(y + 1, -z);
        } else {
            long long first = (total(hash_tree, x + z - 1) - total(hash_tree, x)) % MOD;
            long long second = (total(hash_tree, y + z - 1) - total(hash_tree, y)) % MOD;
            int result = 0;
            if ((first * power_of[y] - second * power_of[x]) % MOD == 0)
                result = (total(plain_tree, x) - total(plain_tree, y)) % 26 == 0 ? 2 : 1;
            answers[made++] = result;
        }
    }
    return made;
}

int main(void) {
    static char sign[100005];
    static int events[100005][4], answers[100005];
    int n, q;
    if (scanf("%d %d %100000s", &n, &q, sign) != 3) return 0;
    for (int i = 0; i < q; i++)
        for (int j = 0; j < 4; j++) scanf("%d", &events[i][j]);
    int made = sign_answers(n, sign, q, events, answers);
    for (int i = 0; i < made; i++) printf("%d\n", answers[i]);
    return 0;
}
