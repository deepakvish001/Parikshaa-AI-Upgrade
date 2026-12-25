#include <bits/stdc++.h>
using namespace std;

// Return the line of all 2^k cards.
vector<int> cardOrder(int k, int a, int b) {
    int total = 1 << k;
    int rule = total + 1;
    while (true) {
        bool prime = true;
        for (int f = 2; f < total && prime; f++) {
            int high = 31 - __builtin_clz(f), rest = rule;
            if (2 * high > k) break;
            for (int s = k; s >= high; s--) {
                if (rest >> s & 1) rest ^= f << (s - high);
            }
            if (rest == 0) prime = false;
        }
        if (prime) break;
        rule += 2;
    }
    vector<int> line = {a};
    int x = a ^ b;
    for (int i = 1; i < total; i++) {
        x *= 2;
        if (x >= total) x ^= rule;
        line.push_back(x ^ a);  // viz: card
    }
    return line;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, a, b;
    cin >> k >> a >> b;
    string out;
    for (int card : cardOrder(k, a, b)) out += to_string(card) + ' ';
    out.back() = '\n';
    cout << out;
    return 0;
}
