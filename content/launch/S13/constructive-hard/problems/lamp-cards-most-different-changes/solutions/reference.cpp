#include <bits/stdc++.h>
using namespace std;

// Return the line of all 2^k cards.
vector<int> cardOrder(int k, int a, int b) {
    int total = 1 << k;
    int rule = total + 1;
    while (true) {
        int x = 1, steps = 0;
        do {
            x *= 2;
            if (x >= total) x ^= rule;
            steps++;
        } while (x > 1 && steps < total);
        if (x == 1 && steps == total - 1) break;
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
