#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int limit_, late_, asked_count, level_count;
long long fixed_, low_end = 1, high_end;
long long asked[1000], levels[1000];

/* about how many more questions you need if x is in low..high */
int trouble(long long low, long long high) {
    int level = 0, lost = 0;
    while (levels[level] < high - low + 1) level++;
    while (lost < late_) {
        long long m = asked[asked_count - late_ + lost];
        if (low <= m && m < high) break;
        lost++;
    }
    return level + lost;
}

int ask(long long m) {
    if (asked_count == limit_) {
        printf("Too many questions\n");
        exit(0);
    }
    asked[asked_count++] = m;
    if (asked_count <= late_) return -1;
    long long old = asked[asked_count - 1 - late_];
    int yes;
    if (fixed_ > 0) yes = fixed_ <= old;
    else if (old < low_end || old >= high_end) yes = old >= high_end;
    else {
        int a = trouble(low_end, old), b = trouble(old + 1, high_end);
        yes = a > b || (a == b && old - low_end + 1 >= high_end - old);
    }
    if (yes) {
        if (old < high_end) high_end = old;
    } else if (old + 1 > low_end) low_end = old + 1;
    return yes;
}

/* Return x. Call ask(m) at most q times; it answers the question asked d calls earlier. */
long long find_number(long long n, int d, int q) {
    long long f[500], starts[500];
    for (int i = 0; i <= d; i++) f[i] = 1;
    int left = d;
    while (f[left] < n) {
        left++;
        f[left] = f[left - 1] + f[left - 1 - d];
    }
    long long low = 1;
    while (left > d) {
        long long top = low;
        int calls = 0;
        while (calls < left) {
            int now = left - calls;
            starts[calls] = top;
            long long m = n;
            if (now > d) {
                long long end = top + f[now - d - 1] - 1;
                if (end < n) m = end;
                top = end + 1;
            }
            int reply = ask(m);
            calls++;
            if (calls > d && reply == 1) {
                top = starts[calls - 1 - d];
                break;
            }
        }
        low = top;
        left -= calls;
    }
    return low;
}

int main(void) {
    long long n;
    if (scanf("%lld %d %d %lld", &n, &late_, &limit_, &fixed_) != 4) return 0;
    high_end = n;
    for (level_count = 0; level_count <= late_; level_count++) levels[level_count] = 1;
    while (levels[level_count - 1] < n) {
        levels[level_count] = levels[level_count - 1] + levels[level_count - 1 - late_];
        level_count++;
    }
    long long answer = find_number(n, late_, limit_);
    printf("%lld\n%d\n", answer, asked_count);
    for (int i = 0; i < asked_count; i++) printf(i ? " %lld" : "%lld", asked[i]);
    printf("\n");
    return 0;
}
