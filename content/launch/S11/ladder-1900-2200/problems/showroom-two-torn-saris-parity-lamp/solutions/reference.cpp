#include <bits/stdc++.h>
using namespace std;

int hiddenA, hiddenB, limitCalls, used = 0;

int ask(const vector<int>& items) {
    if (++used > limitCalls) {
        cout << "Too many questions" << endl;
        exit(0);
    }
    int c = 0;
    for (int v : items) c += (v == hiddenA || v == hiddenB);
    return c % 2;
}

// Use ask(list) and return the two torn saris, smaller first.
pair<int, int> findTorn(int n) {
    int bits = 0;
    while ((n - 1) >> bits) bits++;
    int x = 0;
    for (int j = 0; j < bits; j++) {
        vector<int> items;
        for (int v = 1; v <= n; v++)
            if ((v - 1) >> j & 1) items.push_back(v);
        if (ask(items)) x |= 1 << j;
    }
    int high = 0;
    while (x >> (high + 1)) high++;
    int first = 0;
    for (int j = 0; j < bits; j++) {
        if (j == high) continue;
        vector<int> half;
        for (int v = 1; v <= n; v++)
            if (!((v - 1) >> high & 1) && ((v - 1) >> j & 1)) half.push_back(v);
        if (ask(half)) first |= 1 << j;  // viz: bit
    }
    return {first + 1, (first ^ x) + 1};
}

int main() {
    int n;
    cin >> n >> hiddenA >> hiddenB;
    int bits = 0;
    while ((n - 1) >> bits) bits++;
    limitCalls = 2 * bits - 1;
    auto [a, b] = findTorn(n);
    cout << a << ' ' << b << '\n';
    return 0;
}
