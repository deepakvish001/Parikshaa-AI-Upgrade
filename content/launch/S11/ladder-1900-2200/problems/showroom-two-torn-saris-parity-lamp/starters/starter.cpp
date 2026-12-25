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
    // TODO: your code here
    return {0, 0};
}

int main() {
    int n;
    cin >> n >> hiddenA >> hiddenB;
    int bits = 0;
    while ((n - 1) >> bits) bits++;
    limitCalls = 2 * bits - 1;
    // solve and print
    return 0;
}
