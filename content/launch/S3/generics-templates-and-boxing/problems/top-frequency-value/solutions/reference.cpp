#include <bits/stdc++.h>
using namespace std;

// Works for any T that has < (for sort) and == (for runs): int, long long, string, ...
// The scan goes from small to large and replaces the best only on a strictly bigger
// count, so a tie keeps the smaller value.
template <typename T>
pair<T, int> mostFrequent(vector<T>& items) {
    sort(items.begin(), items.end());   // viz: sort
    T best = items[0];
    int bestCount = 0;
    size_t i = 0;
    while (i < items.size()) {
        size_t j = i;
        while (j < items.size() && items[j] == items[i]) j++;
        T value = items[i];
        int count = (int)(j - i);   // viz: run
        if (count > bestCount) {
            best = value;
            bestCount = count;   // viz: best
        }
        i = j;
    }
    return {best, bestCount};
}

static char buf[1 << 21];

int main() {
    size_t len = fread(buf, 1, sizeof(buf), stdin);
    size_t pos = 0;
    auto nextInt = [&]() {
        while (pos < len && buf[pos] != '-' && (buf[pos] < '0' || buf[pos] > '9')) pos++;
        bool negative = false;
        if (buf[pos] == '-') {
            negative = true;
            pos++;
        }
        int value = 0;
        while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') value = value * 10 + (buf[pos++] - '0');
        return negative ? -value : value;
    };
    int n = nextInt();
    vector<int> values(n);   // |v| <= 10^9 fits in int
    for (int i = 0; i < n; i++) values[i] = nextInt();
    pair<int, int> answer = mostFrequent(values);   // T = int
    printf("%d %d\n", answer.first, answer.second);
    return 0;
}
